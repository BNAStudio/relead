import { useEffect, useId, useRef, type ReactNode } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

interface ErrorStateProps {
  title?: string;
  message: string;
  action: ReactNode;
}

export function ErrorState({ title = 'Something went wrong', message, action }: ErrorStateProps) {
  const titleId = useId();
  const messageId = useId();
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <Stack
      component="main"
      aria-labelledby={titleId}
      spacing={2}
      sx={{ alignItems: 'flex-start', px: { xs: 2, sm: 3 }, py: { xs: 3, sm: 4 } }}
    >
      <title>{`${title} | ReLead`}</title>
      <Typography
        variant="h1"
        id={titleId}
        ref={titleRef}
        tabIndex={-1}
        aria-describedby={messageId}
      >
        {title}
      </Typography>
      <Typography id={messageId} color="text.secondary">
        {message}
      </Typography>
      {action}
    </Stack>
  );
}
