/** A song of the jukebox, played from its official video on YouTube. */
export interface Track {
  /** YouTube video id. */
  videoId: string;
  title: string;
  artist: string;
  year: number;
  /** YouTube channel that published the video, credited in the panel. */
  channel: string;
}
