import TextInput from "@/components/shared/input-fields/TextInput";
import ReusableForm from "@/components/shared/ReusableForm";
import { Box, Button, Grid } from "@mui/material";
import React from "react";
// import { FieldValues } from "react-hook-form";

export default function ContactForm() {
  const handleSubmit = () => {
    // console.log(data);
  };
  return (
    <Box>
      <ReusableForm onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextInput name={'name'} label={'Name'} required />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextInput name={'email'} label={'Email'} required />
          </Grid>
          <Grid item xs={12}>
            <TextInput name={'subject'} label={'Subject'} required />
          </Grid>
          <Grid item xs={12}>
            <TextInput name={'message'} label={'Message'} row={6} multiline required />
          </Grid>
          <Grid item xs={12}>
            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{
                px: 3,
                py: 1.5,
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
              Submit
            </Button>
          </Grid>
        </Grid>
      </ReusableForm>
    </Box>
  );
}
