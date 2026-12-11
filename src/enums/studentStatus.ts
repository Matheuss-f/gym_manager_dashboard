const studentStatus = {
  ACTIVE: 'Ativo',
  INACTIVE: 'Inativo',
} as const;

export type StudentStatus = (typeof studentStatus)[keyof typeof studentStatus];

export default studentStatus;
