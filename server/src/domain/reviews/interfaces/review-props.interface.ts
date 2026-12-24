export interface ReviewProps {
  id: number;
  instrumentId: number;
  userId: string;
  /** Full name of the author; only a short form of it is ever shown. */
  authorName: string;
  rating: number;
  comment: string | null;
  createdAt: Date;
  updatedAt: Date;
}
