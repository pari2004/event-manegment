import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Chip,
} from '@mui/material';

const Announcements: React.FC = () => {
  const announcements = [
    {
      id: 1,
      title: 'Welcome to New Academic Year',
      content: 'We welcome all students to the new academic year. Please check your room assignments.',
      category: 'Academic',
      date: '2024-08-25',
    },
    {
      id: 2,
      title: 'Maintenance Schedule',
      content: 'Water supply will be interrupted on Sunday from 10 AM to 2 PM for maintenance.',
      category: 'Maintenance',
      date: '2024-08-24',
    },
    {
      id: 3,
      title: 'Cultural Event Registration',
      content: 'Registration is now open for the annual cultural fest. Register before September 1st.',
      category: 'Cultural',
      date: '2024-08-23',
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Academic':
        return 'primary';
      case 'Maintenance':
        return 'warning';
      case 'Cultural':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Announcements
      </Typography>
      
      <Box sx={{ mt: 3 }}>
        {announcements.map((announcement) => (
          <Card key={announcement.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                <Typography variant="h6" component="h2">
                  {announcement.title}
                </Typography>
                <Chip
                  label={announcement.category}
                  color={getCategoryColor(announcement.category) as any}
                  size="small"
                />
              </Box>
              <Typography variant="body1" color="textSecondary" paragraph>
                {announcement.content}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Posted on {new Date(announcement.date).toLocaleDateString()}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
};

export default Announcements;
