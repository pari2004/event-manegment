import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Chip,
  Fab,
} from '@mui/material';
import { Add } from '@mui/icons-material';

const Complaints: React.FC = () => {
  const complaints = [
    {
      id: 1,
      title: 'WiFi Connection Issues',
      description: 'Internet connection is very slow in Room 201.',
      category: 'Technical',
      status: 'In Progress',
      date: '2024-08-23',
    },
    {
      id: 2,
      title: 'Broken Window',
      description: 'Window in common room is broken and needs repair.',
      category: 'Maintenance',
      status: 'Pending',
      date: '2024-08-22',
    },
    {
      id: 3,
      title: 'Noise Complaint',
      description: 'Loud music from neighboring room during study hours.',
      category: 'Behavioral',
      status: 'Resolved',
      date: '2024-08-20',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'warning';
      case 'In Progress':
        return 'info';
      case 'Resolved':
        return 'success';
      default:
        return 'default';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Technical':
        return 'primary';
      case 'Maintenance':
        return 'secondary';
      case 'Behavioral':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        My Complaints
      </Typography>
      
      <Box sx={{ mt: 3 }}>
        {complaints.map((complaint) => (
          <Card key={complaint.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                <Typography variant="h6" component="h2">
                  {complaint.title}
                </Typography>
                <Box display="flex" gap={1}>
                  <Chip
                    label={complaint.category}
                    color={getCategoryColor(complaint.category) as any}
                    size="small"
                  />
                  <Chip
                    label={complaint.status}
                    color={getStatusColor(complaint.status) as any}
                    size="small"
                  />
                </Box>
              </Box>
              
              <Typography variant="body1" color="textSecondary" paragraph>
                {complaint.description}
              </Typography>
              
              <Typography variant="caption" color="textSecondary">
                Submitted on {new Date(complaint.date).toLocaleDateString()}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Fab
        color="primary"
        aria-label="add complaint"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
        }}
      >
        <Add />
      </Fab>
    </Container>
  );
};

export default Complaints;
