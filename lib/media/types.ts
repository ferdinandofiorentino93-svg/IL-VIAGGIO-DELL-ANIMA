export type MediaAsset = {
  id: string;
  file_name: string;
  mime_type: string;
  media_type: "image" | "video";
  file_size: number;
  alt_text: string | null;
  caption: string | null;
  created_at: string;
};
