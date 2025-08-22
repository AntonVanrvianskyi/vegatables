import { type SxProps, Typography } from '@mui/material';
interface SubtitleTextProps {
  sx?: SxProps;
  text: string;
}

export function Subtitle1({ sx, text }: SubtitleTextProps) {
  return (
    <Typography variant="subtitle1" sx={sx} fontStyle="normal">
      {text}
    </Typography>
  );
}
