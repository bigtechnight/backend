export enum BadRequestErrorMessages {
  GAME_FINISHED = 'Game is finished',
  INVALID_SELECTION = 'You can select only one unit or projects',
  NO_SELECTION = 'You must select at least one project',
  NO_SELCTED_ACTION = 'You must select action',
  NO_ROUNDS_FOUND = 'No rounds found',
  NO_MORE_QUIZ_CHOICES = 'No more quiz choices',
  UNIT_NOT_FOUND = 'Unit not found',
  MUST_SELECT_TWO_PROJECTS = 'You must select two projects',
  NOT_ENOUGH_CASH = 'Not enough cash',
  GAME_NOT_FINISHED = 'Game is not finished',
  ACTION_NOT_FOUND = 'Action not found',
  NAME_NOT_AVAILABLE = 'Name not available',
}

export enum UnauthorizedErrorMessages {
  MISSING_AUTH_HEADER = 'Authorization header is missing',
  INVALID_AUTH_FORMAT = 'Invalid authorization format. Use: Bearer {token}',
  INVALID_TOKEN = 'Invalid token',
  TOKEN_VALIDATION_FAILED = 'Token validation failed',
}
