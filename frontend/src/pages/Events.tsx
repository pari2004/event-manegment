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
import { CalendarToday, LocationOn, People } from '@mui/icons-material';

const Events: React.FC = () => {
  const events = [
    {
      id: 1,
      title: 'Welcome Party',
      description: 'Join us for a welcome party for new students in the hostel.',
      date: '2024-09-01',
      time: '7:00 PM',
      location: 'Common Hall',
      attendees: 45,
      maxAttendees: 100,
    },
    {
      id: 2,
      title: 'Study Group Session',
      description: 'Mathematics study group for first-year students.',
      date: '2024-08-28',
      time: '6:00 PM',
      location: 'Study Room A',
      attendees: 12,
      maxAttendees: 20,
    },
    {
      id: 3,
      title: 'Movie Night',
      description: 'Weekly movie night featuring the latest blockbuster.',
      date: '2024-08-30',
      time: '8:00 PM',
      location: 'Recreation Room',
      attendees: 28,
      maxAttendees: 50,
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Events
      </Typography>
      
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {events.map((event) => (
          <Grid item xs={12} md={6} lg={4} key={event.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="h2" gutterBottom>
                  {event.title}
                </Typography>
                
                <Typography variant="body2" color="textSecondary" paragraph>
                  {event.description}
                </Typography>
                
                <Box sx={{ mb: 2 }}>
                  <Box display="flex" alignItems="center" mb={1}>
                    <CalendarToday fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="body2">
                      {new Date(event.date).toLocaleDateString()} at {event.time}
                    </Typography>
                  </Box>
                  
                  <Box display="flex" alignItems="center" mb={1}>
                    <LocationOn fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="body2">
                      {event.location}
                    </Typography>
                  </Box>
                  
                  <Box display="flex" alignItems="center">
                    <People fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="body2">
                      {event.attendees}/{event.maxAttendees} attending
                    </Typography>
                  </Box>
                </Box>
                
                <Chip
                  label={event.attendees < event.maxAttendees ? 'Available' : 'Full'}
                  color={event.attendees < event.maxAttendees ? 'success' : 'error'}
                  size="small"
                />
              </CardContent>
              
              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  variant="contained"
                  fullWidth
                  disabled={event.attendees >= event.maxAttendees}
                >
                  {event.attendees >= event.maxAttendees ? 'Event Full' : 'Register'}
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Events;
