const titleFeedbackRating = [
  {
    title: 'とても心配',
    rating: 1,
  },
  {
    title: '心配',
    rating: 2,
  },
  {
    title: 'やや心配',
    rating: 3,
  },
  {
    title: '普通',
    rating: 4,
  },
  {
    title: '良い',
    rating: 5,
  },
  {
    title: 'とても良い',
    rating: 6,
  },
];

const feedbackTitleList: string[] = [
  'こころの元気さ',
  '学校での生活のこと',
  '友達のこと',
  '家での生活のこと',
  'ゲームやインターネットのこと',
];

const feedbackTooltipList: string[] = [
  '落ち込み、不安や心配ごと、イライラなどが大きくなっていないか、こころが元気かどうかを見ています。',
  '学校の状態に対して、不満を抱えていないか、先生との関係や学級集団の中で満足しているかを見ています。',
  '友だちとのかかわりや一緒の行動に参加することについて、大変さを感じていないか、満足しているかを見ています。',
  '家での生活でストレスを感じていないか、家族との関係に安心したりリラックスしたりできているかを見ています。',
  '普段、どのくらいの長さの時間ゲームやインターネットをしているか、長すぎてこころの状態が心配な状態になっていないかを見ています。',
];

const noteHeadTable: string[] = [
  '落ち込み、不安や心配ごと、イライラなどが大きくなっていないか、こころが元気かどうかを見ています。',
  '学校の状態に対して、不満を抱えていないか、先生との関係や学級集団の中で満足しているかを見ています。',
  '友だちとのかかわりや一緒の行動に参加することについて、大変さを感じていないか、満足しているかを見ています。',
  '家での生活でストレスを感じていないか、家族との関係に安心したりリラックスしたりできているかを見ています。',
  '普段、どのくらいの長さの時間ゲームやインターネットをしているか、長すぎてこころの状態が心配な状態になっていないかを見ています。',
];

const headTable: string[] = [
  'こころの元気さ',
  '学校での生活のこと',
  '友達のこと',
  '家での生活のこと',
  'ゲームやインターネットのこと',
];

const oldMunicipalitySuita = 'suita-c';
const municipalitySuita = 'suita-c27';
export {
  titleFeedbackRating,
  feedbackTitleList,
  feedbackTooltipList,
  noteHeadTable,
  headTable,
  municipalitySuita,
  oldMunicipalitySuita,
};
export enum LANGUAGES {
  KANJI = 'kanji',
  HIRAGANA = 'hiragana',
}
