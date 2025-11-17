import { titleFeedbackRating } from '../constants';

export const convertFeedbackRating = (rating: number, unanswered: boolean | null = false) => {
  const title = titleFeedbackRating.find((item) => item.rating === rating);
  return rating ? `${unanswered ? '＊' : ''} ${rating}  ${title?.title}` : '';
};
