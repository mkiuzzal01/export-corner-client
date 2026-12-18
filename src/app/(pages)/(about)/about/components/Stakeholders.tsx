import { Avatar, Box, Grid, IconButton, Paper, Typography } from '@mui/material';
import { Linkedin, Twitter } from 'lucide-react';

import stackHolder_1 from '../../../../../../public/assets/stakeholders/stake-holder (1).jpeg';
import stackHolder_2 from '../../../../../../public/assets/stakeholders/stake-holder (2).jpeg';
import stackHolder_3 from '../../../../../../public/assets/stakeholders/stake-holder (3).jpeg';

interface Stakeholder {
  bio: string;
  avatar: string;
  social: {
    linkedin: string;
    twitter: string;
  };
}

const STAKEHOLDERS: Stakeholder[] = [
  {
    bio: 'Always moving forward with positivity and vision.',
    avatar: stackHolder_1.src,
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    bio: 'Always moving forward with positivity and vision.',
    avatar: stackHolder_2.src,
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    bio: 'Focused on creating a better tomorrow with passion.',
    avatar: stackHolder_3.src,
    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
];

export default function Stakeholders() {
  return (
    <Box sx={{ my: 10 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 6, textAlign: 'center', fontWeight: 700 }}>
        Meet Our Team
      </Typography>

      <Grid container spacing={6} justifyContent="center">
        {STAKEHOLDERS.map((member, index) => (
          <Grid item xs={12} md={6} lg={3} key={index}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                borderRadius: 3,
                textAlign: 'center',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: 6,
                },
              }}
            >
              <Avatar
                src={member.avatar}
                alt={member.bio}
                sx={{
                  width: 120,
                  height: 120,
                  mb: 3,
                  border: '3px solid var(--color-brand-primary)',
                }}
              />

              <Typography variant="body2" color="text.secondary" sx={{ my: 2 }}>
                {member.bio}
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, mt: 'auto' }}>
                <IconButton
                  component="a"
                  href={member.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </IconButton>
                <IconButton
                  component="a"
                  href={member.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </IconButton>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
