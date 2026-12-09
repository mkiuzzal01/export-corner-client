import { Box, Slider, SliderProps } from '@mui/material';
import React from 'react';

function valuetext(value: number) {
  return `${value}°C`;
}

export default function RangeInput() {
  const [value, setValue] = React.useState<number[]>([20, 37]);

  const handleChange: SliderProps['onChange'] = (newValue) => {
    if (Array.isArray(newValue)) {
      setValue(newValue);
    }
  };

  return (
    <Box>
      <Slider
        getAriaLabel={() => 'Price range'}
        value={value}
        onChange={handleChange}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
      />
    </Box>
  );
}
