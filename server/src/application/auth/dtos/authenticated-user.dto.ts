import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { IssuedTokensDto } from './issued-tokens.dto.ts';

/** A signed-in user and the tokens of the new session. */
export interface AuthenticatedUserDto {
  user: UserEntity;
  tokens: IssuedTokensDto;
}
