/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import TextInput from '@/components/shared/input-fields/TextInput';
import ReusableForm from '@/components/shared/ReusableForm';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Container, Grid, Paper, Typography } from '@mui/material';
import { FieldValues } from 'react-hook-form';
import { resetPasswordValidationSchema } from './resetPasswordValidation';
import { useResetPasswordMutation } from '@/redux/features/auth/auth.Api';
import { useToast } from '@/utils/tost-alert/ToastProvider';
import { useRouter, useSearchParams } from 'next/navigation';

export default function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { showToast } = useToast();
  const [resetPass, { isLoading }] = useResetPasswordMutation();

  const token = searchParams.get('token');
  const email = searchParams.get('email');

  const handleSubmit = async (values: FieldValues) => {
    try {
      if (values?.password !== values?.confirmPassword) {
        showToast({ message: 'Passwords do not match', type: 'error' });
        return;
      }

      const payload = {
        data: { email, newPassword: values?.password },
        token,
      };

      const res = await resetPass(payload).unwrap();

      if (res?.success) {
        showToast({
          message: 'Password updated successfully',
          type: 'success',
        });
        router.push('/login');
      }
    } catch (error: any) {
      showToast({
        message: error?.data?.message || 'Something went wrong',
        type: 'error',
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
            Please to your new password
          </Typography>

          <ReusableForm
            onSubmit={handleSubmit}
            resolver={zodResolver(resetPasswordValidationSchema)}
          >
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextInput name="password" label="Password" type="password" required />
              </Grid>
              <Grid item xs={12}>
                <TextInput
                  name="confirmPassword"
                  label="Confirm password"
                  type="password"
                  required
                />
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
                  {isLoading ? 'Processing' : 'Submit'}
                </Button>
              </Grid>
            </Grid>
          </ReusableForm>
        </Paper>
      </Container>
    </Box>
  );
}
