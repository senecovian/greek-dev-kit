import type { GreekGender } from './typography';

const small = ['', 'ένα', 'δύο', 'τρία', 'τέσσερα', 'πέντε', 'έξι', 'επτά', 'οκτώ', 'εννέα', 'δέκα', 'έντεκα', 'δώδεκα'];
const tens = ['', 'δέκα', 'είκοσι', 'τριάντα', 'σαράντα', 'πενήντα', 'εξήντα', 'εβδομήντα', 'ογδόντα', 'ενενήντα'];
const hundreds = ['', '', 'διακόσι', 'τριακόσι', 'τετρακόσι', 'πεντακόσι', 'εξακόσι', 'επτακόσι', 'οκτακόσι', 'εννιακόσι'];
const forms = {
  masculine: { one: 'ένας', ending: 'οι' },
  feminine: { one: 'μία', ending: 'ες' },
  neuter: { one: 'ένα', ending: 'α' }
};

function group(value: number, gender: GreekGender): string {
  const words: string[] = [];
  const count = Math.floor(value / 100);
  const rest = value % 100;
  if (count === 1) words.push(rest ? 'εκατόν' : 'εκατό');
  if (count > 1) words.push(hundreds[count] + forms[gender].ending);
  if (rest >= 20) words.push(tens[Math.floor(rest / 10)]);
  const unit = rest < 13 ? rest : rest % 10;
  let word = small[unit];
  if (unit === 1) word = forms[gender].one;
  if (unit === 3 && gender !== 'neuter') word = 'τρεις';
  if (unit === 4 && gender !== 'neuter') word = 'τέσσερις';
  if (rest >= 13 && rest < 20) word = 'δεκα' + word;
  if (word) words.push(word);
  return words.join(' ');
}

export function numberToGreekWords(value: bigint | number, gender: GreekGender = 'neuter'): string {
  if (typeof value !== 'bigint' && !Number.isSafeInteger(value)) throw new RangeError('Expected an integer');
  if (!Object.hasOwn(forms, gender)) throw new RangeError('Invalid gender');
  let n = BigInt(value);
  if (!n) return 'μηδέν';
  const words: string[] = [];
  if (n < 0n) {
    words.push('μείον');
    n = -n;
  }
  if (n >= 1000000000000n) throw new RangeError('Expected fewer than thirteen digits');
  for (const [scale, singular, plural] of [
    [1000000000n, 'δισεκατομμύριο', 'δισεκατομμύρια'],
    [1000000n, 'εκατομμύριο', 'εκατομμύρια']
  ] as const) {
    const count = Number(n / scale);
    if (count) words.push(group(count, 'neuter'), count === 1 ? singular : plural);
    n %= scale;
  }
  const thousands = Number(n / 1000n);
  if (thousands === 1) words.push('χίλι' + forms[gender].ending);
  if (thousands > 1) words.push(group(thousands, 'feminine'), 'χιλιάδες');
  if (n % 1000n) words.push(group(Number(n % 1000n), gender));
  return words.join(' ');
}
