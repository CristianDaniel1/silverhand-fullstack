import { resolve } from 'node:path';
import type { Logger } from 'pino';
import * as adminUseCases from '../application/admin/use-cases/index.ts';
import * as authUseCases from '../application/auth/use-cases/index.ts';
import { SessionIssuerService } from '../application/auth/services/session-issuer.service.ts';
import * as cartUseCases from '../application/carts/use-cases/index.ts';
import * as instrumentUseCases from '../application/instruments/use-cases/index.ts';
import { OrderPaymentService } from '../application/orders/services/order-payment.service.ts';
import { OrderStatusService } from '../application/orders/services/order-status.service.ts';
import * as orderUseCases from '../application/orders/use-cases/index.ts';
import * as reviewUseCases from '../application/reviews/use-cases/index.ts';
import type { ImageStorage } from '../application/ports/image-storage.port.ts';
import * as userUseCases from '../application/users/use-cases/index.ts';
import type { Envs } from '../config/envs.ts';
import { LoggerAdapter } from '../config/logger.adapter.ts';
import { PostgresDatabase } from '../data/postgres/index.ts';
import { OrderPricingService } from '../domain/orders/services/order-pricing.service.ts';
import type { PrismaClient } from '../generated/prisma/client.ts';
import { BcryptAdapter } from '../infrastructure/adapters/bcrypt.adapter.ts';
import { CloudinaryAdapter } from '../infrastructure/adapters/cloudinary.adapter.ts';
import { FakePaymentGatewayAdapter } from '../infrastructure/adapters/fake-payment-gateway.adapter.ts';
import { JwtAdapter } from '../infrastructure/adapters/jwt.adapter.ts';
import { LocalStorageAdapter } from '../infrastructure/adapters/local-storage.adapter.ts';
import { NodemailerAdapter } from '../infrastructure/adapters/nodemailer.adapter.ts';
import { PinoErrorReporterAdapter } from '../infrastructure/adapters/pino-error-reporter.adapter.ts';
import { SystemClockAdapter } from '../infrastructure/adapters/system-clock.adapter.ts';
import { ExpirePendingOrdersJob } from '../infrastructure/jobs/expire-pending-orders.job.ts';
import { CartRepositoryImpl } from '../infrastructure/repositories/cart.repository.impl.ts';
import { InstrumentRepositoryImpl } from '../infrastructure/repositories/instrument.repository.impl.ts';
import { OrderRepositoryImpl } from '../infrastructure/repositories/order.repository.impl.ts';
import { ReviewRepositoryImpl } from '../infrastructure/repositories/review.repository.impl.ts';
import { SessionRepositoryImpl } from '../infrastructure/repositories/session.repository.impl.ts';
import { UnitOfWorkImpl } from '../infrastructure/repositories/unit-of-work.impl.ts';
import { UserRepositoryImpl } from '../infrastructure/repositories/user.repository.impl.ts';
import { ResetPasswordEmailHtmlTemplate } from '../infrastructure/templates/reset-password-email.template.ts';
import { AdminController } from '../presentation/admin/admin.controller.ts';
import { AdminRoutes } from '../presentation/admin/admin.routes.ts';
import { AuthController } from '../presentation/auth/auth.controller.ts';
import { AuthRoutes } from '../presentation/auth/auth.routes.ts';
import { CookieParserAdapter } from '../presentation/auth/cookie-parser.adapter.ts';
import { CartsController } from '../presentation/carts/carts.controller.ts';
import { CartRoutes } from '../presentation/carts/carts.routes.ts';
import { HealthController } from '../presentation/health/health.controller.ts';
import { HealthRoutes } from '../presentation/health/health.routes.ts';
import { InstrumentsController } from '../presentation/instruments/instruments.controller.ts';
import { InstrumentRoutes } from '../presentation/instruments/instruments.routes.ts';
import { AuthMiddleware } from '../presentation/middlewares/auth.middleware.ts';
import { RateLimitMiddleware } from '../presentation/middlewares/rate-limit.middleware.ts';
import { OrdersController } from '../presentation/orders/orders.controller.ts';
import { OrderRoutes } from '../presentation/orders/orders.routes.ts';
import { ReviewsController } from '../presentation/reviews/reviews.controller.ts';
import { ReviewRoutes } from '../presentation/reviews/reviews.routes.ts';
import { AppRoutes } from '../presentation/routes.ts';
import { Server } from '../presentation/server.ts';
import { API_PREFIX, UPLOADS_ROUTE } from '../presentation/shared/constants/api.constants.ts';
import { DocsRoutes } from '../presentation/shared/docs/docs.routes.ts';
import { UsersController } from '../presentation/users/users.controller.ts';
import { UserRoutes } from '../presentation/users/users.routes.ts';
import type { ContainerOverrides } from './interfaces/container-overrides.interface.ts';

/** Composition root: wires adapters into use cases and use cases into the HTTP server. */
export class AppContainer {
  readonly logger: Logger;
  readonly prisma: PrismaClient;
  readonly server: Server;
  readonly expirePendingOrders: orderUseCases.ExpirePendingOrdersUseCase;
  readonly expirePendingOrdersJob: ExpirePendingOrdersJob;

  constructor(
    private readonly envs: Envs,
    overrides: ContainerOverrides = {},
  ) {
    this.logger = LoggerAdapter.create({
      level: envs.LOG_LEVEL,
      isPretty: envs.NODE_ENV === 'development',
    });
    this.prisma = PostgresDatabase.createClient(envs.POSTGRES_URL);

    const clock = overrides.clock ?? new SystemClockAdapter();
    const errorReporter = new PinoErrorReporterAdapter(this.logger);
    const tokenService = new JwtAdapter(envs.JWT_SEED);
    const passwordHasher = new BcryptAdapter();
    const emailService =
      overrides.emailService ??
      new NodemailerAdapter({
        from: envs.MAILER_EMAIL,
        host: envs.MAILER_HOST,
        port: envs.MAILER_PORT,
        service: envs.MAILER_SERVICE,
        password: envs.MAILER_SECRET_KEY,
      });
    const imageStorage = overrides.imageStorage ?? this.createImageStorage();
    const paymentGateway = overrides.paymentGateway ?? new FakePaymentGatewayAdapter();

    const userRepository = new UserRepositoryImpl(this.prisma);
    const sessionRepository = new SessionRepositoryImpl(this.prisma);
    const instrumentRepository = new InstrumentRepositoryImpl(this.prisma);
    const cartRepository = new CartRepositoryImpl(this.prisma);
    const orderRepository = new OrderRepositoryImpl(this.prisma);
    const reviewRepository = new ReviewRepositoryImpl(this.prisma);
    const unitOfWork = new UnitOfWorkImpl(this.prisma);

    const sessionIssuer = new SessionIssuerService(sessionRepository, tokenService, clock);
    const pricingService = new OrderPricingService();
    const paymentService = new OrderPaymentService(paymentGateway, unitOfWork, clock);
    const statusService = new OrderStatusService(paymentGateway, unitOfWork, clock);

    this.expirePendingOrders = new orderUseCases.ExpirePendingOrders(
      orderRepository,
      statusService,
      errorReporter,
      clock,
    );
    this.expirePendingOrdersJob = new ExpirePendingOrdersJob(
      this.expirePendingOrders,
      errorReporter,
    );

    const authController = new AuthController(
      {
        registerUser: new authUseCases.RegisterUser(userRepository, passwordHasher, sessionIssuer),
        loginUser: new authUseCases.LoginUser(userRepository, passwordHasher, sessionIssuer),
        refreshSession: new authUseCases.RefreshSession(
          sessionRepository,
          tokenService,
          sessionIssuer,
          unitOfWork,
          clock,
        ),
        logoutUser: new authUseCases.LogoutUser(sessionRepository, tokenService, clock),
        requestPasswordReset: new authUseCases.RequestPasswordReset(
          userRepository,
          tokenService,
          emailService,
          new ResetPasswordEmailHtmlTemplate(),
          errorReporter,
          clock,
          `${envs.APP_URL}/reset-senha`,
        ),
        resetPassword: new authUseCases.ResetPassword(
          userRepository,
          unitOfWork,
          tokenService,
          passwordHasher,
          clock,
        ),
      },
      new CookieParserAdapter({
        isSecure: envs.NODE_ENV === 'production',
        refreshPath: `${API_PREFIX}/auth`,
      }),
    );

    const usersController = new UsersController({
      getUsers: new userUseCases.GetUsers(userRepository),
      getUser: new userUseCases.GetUser(userRepository),
      createUser: new userUseCases.CreateUser(userRepository, passwordHasher),
      updateUser: new userUseCases.UpdateUser(userRepository),
      changePassword: new userUseCases.ChangePassword(
        userRepository,
        sessionRepository,
        passwordHasher,
        clock,
      ),
      updateProfilePicture: new userUseCases.UpdateProfilePicture(userRepository, imageStorage),
      changeUserRole: new userUseCases.ChangeUserRole(userRepository),
      deleteUser: new userUseCases.DeleteUser(userRepository),
    });

    const instrumentsController = new InstrumentsController({
      getInstruments: new instrumentUseCases.GetInstruments(instrumentRepository),
      getCatalogFacets: new instrumentUseCases.GetCatalogFacets(instrumentRepository),
      getInstrument: new instrumentUseCases.GetInstrument(instrumentRepository),
      createInstrument: new instrumentUseCases.CreateInstrument(instrumentRepository),
      updateInstrument: new instrumentUseCases.UpdateInstrument(instrumentRepository),
      addInstrumentImage: new instrumentUseCases.AddInstrumentImage(
        instrumentRepository,
        imageStorage,
      ),
      removeInstrumentImage: new instrumentUseCases.RemoveInstrumentImage(instrumentRepository),
      archiveInstrument: new instrumentUseCases.ArchiveInstrument(instrumentRepository, clock),
      restoreInstrument: new instrumentUseCases.RestoreInstrument(instrumentRepository),
    });

    const cartsController = new CartsController({
      getCart: new cartUseCases.GetCart(cartRepository),
      addToCart: new cartUseCases.AddToCart(unitOfWork),
      updateCartItem: new cartUseCases.UpdateCartItem(unitOfWork),
      deleteCartItem: new cartUseCases.DeleteCartItem(cartRepository),
      clearCart: new cartUseCases.ClearCart(cartRepository),
    });

    const ordersController = new OrdersController({
      quoteOrder: new orderUseCases.QuoteOrder(cartRepository, pricingService),
      createOrder: new orderUseCases.CreateOrder(
        unitOfWork,
        pricingService,
        paymentService,
        errorReporter,
      ),
      getOrdersOfUser: new orderUseCases.GetOrdersOfUser(orderRepository),
      getOrders: new orderUseCases.GetOrders(orderRepository),
      getOrder: new orderUseCases.GetOrder(orderRepository),
      confirmPixPayment: new orderUseCases.ConfirmPixPayment(unitOfWork, clock),
      payOrderWithCard: new orderUseCases.PayOrderWithCard(
        orderRepository,
        pricingService,
        paymentService,
      ),
      cancelOrder: new orderUseCases.CancelOrder(orderRepository, statusService),
      updateOrderStatus: new orderUseCases.UpdateOrderStatus(statusService),
    });

    const reviewsController = new ReviewsController({
      getInstrumentReviews: new reviewUseCases.GetInstrumentReviews(
        instrumentRepository,
        reviewRepository,
      ),
      getMyReview: new reviewUseCases.GetMyReview(reviewRepository, orderRepository),
      saveReview: new reviewUseCases.SaveReview(
        instrumentRepository,
        reviewRepository,
        orderRepository,
      ),
      deleteReview: new reviewUseCases.DeleteReview(reviewRepository),
      getReviewsOfUser: new reviewUseCases.GetReviewsOfUser(reviewRepository),
    });

    const adminController = new AdminController({
      getAdminSummary: new adminUseCases.GetAdminSummary(orderRepository, instrumentRepository),
    });

    const authMiddleware = new AuthMiddleware(tokenService, userRepository);
    const rateLimit = new RateLimitMiddleware(envs.NODE_ENV !== 'test');

    const appRoutes = new AppRoutes(
      {
        auth: new AuthRoutes(authController, authMiddleware, rateLimit),
        users: new UserRoutes(usersController),
        instruments: new InstrumentRoutes(instrumentsController, authMiddleware),
        reviews: new ReviewRoutes(reviewsController, authMiddleware),
        cart: new CartRoutes(cartsController),
        orders: new OrderRoutes(ordersController, rateLimit),
        admin: new AdminRoutes(adminController),
      },
      authMiddleware,
    );

    this.server = new Server({
      port: envs.PORT,
      logger: this.logger,
      acceptedOrigins: envs.ACCEPTED_ORIGINS,
      routes: appRoutes.routes,
      healthRoutes: new HealthRoutes(new HealthController(() => this.checkDatabase())).routes,
      docsRoutes: envs.NODE_ENV === 'production' ? undefined : new DocsRoutes().routes,
      uploads:
        imageStorage instanceof LocalStorageAdapter
          ? { directory: resolve(envs.UPLOADS_DIR), route: UPLOADS_ROUTE }
          : undefined,
    });
  }

  private createImageStorage(): ImageStorage {
    const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = this.envs;

    if (CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET) {
      return new CloudinaryAdapter({
        cloudName: CLOUDINARY_CLOUD_NAME,
        apiKey: CLOUDINARY_API_KEY,
        apiSecret: CLOUDINARY_API_SECRET,
      });
    }

    const publicBaseUrl = `${this.envs.API_PUBLIC_URL}${UPLOADS_ROUTE}`;
    return new LocalStorageAdapter(resolve(this.envs.UPLOADS_DIR), publicBaseUrl);
  }

  private async checkDatabase(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch {
      return false;
    }
  }
}
