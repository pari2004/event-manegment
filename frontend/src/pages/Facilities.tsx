import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Chip,
  Grid,
} from '@mui/material';
import { AccessTime, People, CheckCircle } from '@mui/icons-material';

const Facilities: React.FC = () => {
  const facilities = [
    {
      id: 1,
      name: 'Study Room A',
      description: 'Quiet study room with AC and WiFi',
      capacity: 20,
      available: true,
      nextAvailable: null,
    },
    {
      id: 2,
      name: 'Recreation Room',
      description: 'Gaming and entertainment area with TV',
      capacity: 30,
      available: false,
      nextAvailable: '2:00 PM',
    },
    {
      id: 3,
      name: 'Common Hall',
      description: 'Large hall for events and gatherings',
      capacity: 100,
      available: true,
      nextAvailable: null,
    },
    {
      id: 4,
      name: 'Gym',
      description: 'Fitness center with basic equipment',
      capacity: 15,
      available: true,
      nextAvailable: null,
    },
    {
      id: 5,
      name: 'Computer Lab',
      description: 'Lab with 25 computers and high-speed internet',
      capacity: 25,
      available: false,
      nextAvailable: '4:00 PM',
    },
    {
      id: 6,
      name: 'Music Room',
      description: 'Soundproof room for music practice',
      capacity: 8,
      available: true,
      nextAvailable: null,
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Facility Booking
      </Typography>
      
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {facilities.map((facility) => (
          <Grid item xs={12} md={6} lg={4} key={facility.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Typography variant="h6" component="h2">
                    {facility.name}
                  </Typography>
                  <Chip
                    icon={facility.available ? <CheckCircle /> : <AccessTime />}
                    label={facility.available ? 'Available' : 'Occupied'}
                    color={facility.available ? 'success' : 'error'}
                    size="small"
                  />
                </Box>
                
                <Typography variant="body2" color="textSecondary" paragraph>
                  {facility.description}
                </Typography>
                
                <Box display="flex" alignItems="center" mb={2}>
                  <People fontSize="small" sx={{ mr: 1 }} />
                  <Typography variant="body2">
                    Capacity: {facility.capacity} people
                  </Typography>
                </Box>
                
                {!facility.available && facility.nextAvailable && (
                  <Typography variant="body2" color="textSecondary">
                    Next available: {facility.nextAvailable}
                  </Typography>
                )}
              </CardContent>
              
              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  variant={facility.available ? 'contained' : 'outlined'}
                  fullWidth
                  disabled={!facility.available}
                >
                  {facility.available ? 'Book Now' : 'Currently Occupied'}
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Facilities;
