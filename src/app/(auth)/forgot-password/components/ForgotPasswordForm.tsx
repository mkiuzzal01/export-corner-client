/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import TextInput from '@/components/shared/input-fields/TextInput';
import ReusableForm from '@/components/shared/ReusableForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Container, Grid, Paper, Typography } from '@mui/material';
import { forgetPasswordValidationSchema } from './forgotPasswordValidation';
import { FieldValues } from 'react-hook-form';
import { useForgetPasswordMutation } from '@/redux/features/auth/auth.Api';
import { useToast } from '@/utils/tost-alert/ToastProvider';

export default function ForgotPasswordForm() {
  const { showToast } = useToast();
  const [forgetPass, { isLoading }] = useForgetPasswordMutation();

  const handleSubmit = async (values: FieldValues) => {
    try {
      const res = await forgetPass(values).unwrap();
      if (res.success) {
        showToast({
          message: 'Please check inbox your mail',
          type: 'info',
        });
      }
    } catch (error: any) {
      showToast({
        message: error?.message || 'Something wrong',
      });
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        background: 'linear-gradient(135deg, #fefce8 0%, #ffe4e6 100%)',
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>
            Welcome Back
          </Typography>
          <Typography variant="body2" align="center" color="text.secondary" mb={3}>
            Retrieve to your password by email
          </Typography>

          <ReusableForm
            onSubmit={handleSubmit}
            resolver={zodResolver(forgetPasswordValidationSchema)}
          >
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextInput name="email" label="Email" required />
              </Grid>

              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    bgcolor: 'var(--color-brand-primary)',
                    color: 'white',
                    boxShadow: '0 2px 12px rgb(255 107 107 / 0.4)',
                    '&:hover': {
                      bgcolor: 'var(--color-brand-secondary)',
                      boxShadow: '0 4px 20px rgb(255 107 107 / 0.6)',
                    },
                  }}
                >
                  {isLoading ? 'Sending...' : 'Send'}
                </Button>
              </Grid>
            </Grid>
          </ReusableForm>
        </Paper>
      </Container>
    </Box>
  );
}
