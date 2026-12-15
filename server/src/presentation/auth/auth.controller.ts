import type { Request, Response } from 'express';
import { UserResponseDto } from '../../application/users/dtos/user-response.dto.ts';
import { BaseController } from '../shared/controllers/base.controller.ts';
import type { CookieParserAdapter } from './cookie-parser.adapter.ts';
import type { AuthUseCases } from './interfaces/auth-use-cases.interface.ts';
import { LoginUserSchema } from './schemas/login-user.validator.ts';
import { RegisterUserSchema } from './schemas/register-user.validator.ts';
import { RequestPasswordResetSchema } from './schemas/request-password-reset.validator.ts';
import { ResetPasswordSchema } from './schemas/reset-password.validator.ts';

export class AuthController extends BaseController {
  constructor(
    private readonly useCases: AuthUseCases,
    private readonly cookieParser: CookieParserAdapter,
  ) {
    super();
  }

  registerUser = async (req: Request, res: Response) => {
    const dto = RegisterUserSchema.parse(req.body);
    const { user, tokens } = await this.useCases.registerUser.execute({
      ...dto,
      userAgent: req.get('user-agent'),
    });

    this.cookieParser.setAuthCookies(res, tokens);
    res.status(201).json(UserResponseDto.fromEntity(user));
  };

  loginUser = async (req: Request, res: Response) => {
    const dto = LoginUserSchema.parse(req.body);
    const { user, tokens } = await this.useCases.loginUser.execute({
      ...dto,
      userAgent: req.get('user-agent'),
    });

    this.cookieParser.setAuthCookies(res, tokens);
    res.status(200).json(UserResponseDto.fromEntity(user));
  };

  refreshSession = async (req: Request, res: Response) => {
    const tokens = await this.useCases.refreshSession.execute({
      refreshToken: this.cookieParser.readRefreshToken(req),
      userAgent: req.get('user-agent'),
    });

    this.cookieParser.setAuthCookies(res, tokens);
    res.status(204).end();
  };

  logout = async (req: Request, res: Response) => {
    await this.useCases.logoutUser.execute(this.cookieParser.readRefreshToken(req));

    this.cookieParser.clearAuthCookies(res);
    res.status(200).json({ message: 'Deslogado com sucesso.' });
  };

  checkAuth = (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    res.status(200).json(UserResponseDto.fromEntity(user));
  };

  requestPasswordReset = async (req: Request, res: Response) => {
    const dto = RequestPasswordResetSchema.parse(req.body);
    await this.useCases.requestPasswordReset.execute(dto);

    res.status(200).json({
      message: 'Se o e-mail estiver cadastrado, enviaremos um link de recuperação',
    });
  };

  resetPassword = async (req: Request, res: Response) => {
    const dto = ResetPasswordSchema.parse(req.body);
    await this.useCases.resetPassword.execute(dto);

    this.cookieParser.clearAuthCookies(res);
    res.status(200).json({ message: 'Senha atualizada com sucesso' });
  };
}
