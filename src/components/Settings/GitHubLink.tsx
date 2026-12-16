import { Link, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";

export const GitHubLink = () => (
  <Link
    href="https://github.com/alexandre-abrioux/soundcloud-reverse"
    target="_blank"
    rel="noopener noreferrer"
    color="inherit"
    underline="none"
    display="flex"
    alignItems="center"
  >
    <GitHubIcon fontSize="small" />
    <Typography fontSize="small" pl={1}>
      GitHub
    </Typography>
  </Link>
);
