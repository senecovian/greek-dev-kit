export function validateGreekPassport(value: string): boolean {
  return /^[A-Z]{2}\d{7}$/.test(value.trim());
}

export function validateGEMI(value: string): boolean {
  return /^\d{12}$/.test(value.trim());
}

export function formatGEMI(value: string): string {
  if (!validateGEMI(value)) throw new RangeError('Expected a twelve-digit GEMI number');
  return 'ELGEMI' + value.trim();
}

export function validateGreekLicensePlate(value: string): boolean {
  return /^(?:[ΑΒΕΖΗΙΚΜΝΟΡΤΥΧ]{3}|[ABEZHIKMNOPTYX]{3})-?[1-9]\d{3}$/.test(value.trim());
}
