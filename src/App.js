import { useState } from 'react';
import { 
  Button, Card, Typography, Box, CircularProgress, 
  Grid, Avatar, Divider, Paper, Chip
} from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

// Mock data - 6 scientific fields with financial metrics
const mockTopics = [
  {
    id: '1',
    name: 'CRISPR Research',
    apy: 12,
    description: 'Precision gene editing technologies',
    risk: 'Low',
    volume: '$2.4M',
    trend: '+8% (30d)',
    field: 'Biotech'
  },
  {
    id: '2',
    name: 'Climate AI',
    apy: 8,
    description: 'Machine learning for carbon capture',
    risk: 'Medium',
    volume: '$1.1M',
    trend: '+3% (30d)',
    field: 'Climate Science'
  },
  {
    id: '3',
    name: 'Quantum Biology',
    apy: 15,
    description: 'Quantum effects in cellular processes',
    risk: 'High',
    volume: '$0.9M',
    trend: '+12% (30d)',
    field: 'Quantum Physics'
  },
  {
    id: '4',
    name: 'Neuroprosthetics',
    apy: 9,
    description: 'AI-driven brain-computer interfaces',
    risk: 'Medium',
    volume: '$1.8M',
    trend: '+5% (30d)',
    field: 'Neuroscience'
  },
  {
    id: '5',
    name: 'Plasma Agriculture',
    apy: 7,
    description: 'Cold plasma for crop enhancement',
    risk: 'Low',
    volume: '$0.6M',
    trend: '+2% (30d)',
    field: 'Agricultural Tech'
  },
  {
    id: '6',
    name: 'Exoplanet Atmospheres',
    apy: 11,
    description: 'Spectroscopic analysis of alien worlds',
    risk: 'High',
    volume: '$1.3M',
    trend: '+9% (30d)',
    field: 'Astrobiology'
  }
];

function App() {
  const [wallet, setWallet] = useState(null);
  const [agentActive, setAgentActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const connectWallet = () => {
    setWallet('0x742d...35a1'); // Mock address
  };

  const activateAgent = () => {
    setLoading(true);
    setTimeout(() => {
      setAgentActive(true);
      setLoading(false);
    }, 1500);
  };

  const stake = (topicName) => {
    alert(`Mock staking in ${topicName} pool!`);
  };

  return (
    <Box sx={{ p: 4, maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar src="/logo1.png" sx={{ width: 60, height: 60, mr: 2 }} />
          <Avatar src="/logo2.png" sx={{ width: 60, height: 60 }} />
        </Box>
        {!wallet ? (
          <Button 
            variant="contained" 
            onClick={connectWallet}
            startIcon={<AccountBalanceWalletIcon />}
            sx={{ bgcolor: '#6a1b9a', '&:hover': { bgcolor: '#4a148c' } }}
          >
            Connect Wallet
          </Button>
        ) : (
          <Chip label={wallet} color="secondary" />
        )}
      </Box>

      {/* Project Intro (shown before agent activates) */}
      {!agentActive && (
        <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 4 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
            Welcome to DeSci Capital
          </Typography>
          <Typography paragraph>
            Our AI agent analyzes trending scientific fields in the Decentralized Science (DeSci) 
            ecosystem. By staking TRAC tokens, you fund high-impact research and earn yields 
            from citation rewards.
          </Typography>
          <Typography paragraph>
            Click "Analyze Trends" to discover the most promising investment opportunities 
            across 6 scientific disciplines:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {[...new Set(mockTopics.map(t => t.field))].map(field => (
              <Chip key={field} label={field} color="primary" variant="outlined" />
            ))}
          </Box>
          <Button
            variant="contained"
            onClick={activateAgent}
            startIcon={<ScienceIcon />}
            disabled={loading}
            sx={{ bgcolor: '#009688', '&:hover': { bgcolor: '#00796b' } }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Analyze Trends'}
          </Button>
        </Paper>
      )}

      {/* Results Grid */}
      {agentActive && (
        <Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Investment Opportunities
          </Typography>
          <Grid container spacing={4}>
            {mockTopics.map((topic) => (
              <Grid item xs={12} md={6} lg={4} key={topic.id}>
                <Card sx={{ 
                  p: 3, 
                  height: '100%',
                  borderLeft: '4px solid',
                  borderColor: 
                    topic.risk === 'Low' ? '#4caf50' : 
                    topic.risk === 'Medium' ? '#ff9800' : '#f44336'
                }}>
                  <Chip label={topic.field} color="primary" size="small" sx={{ mb: 1 }} />
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {topic.name}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 2, fontSize: '0.9rem' }}>
                    {topic.description}
                  </Typography>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Grid container spacing={1}>
                    {[
                      { label: 'APY', value: `${topic.apy}%`, color: '#2196f3' },
                      { label: 'Risk', value: topic.risk, 
                        color: 
                          topic.risk === 'Low' ? '#4caf50' : 
                          topic.risk === 'Medium' ? '#ff9800' : '#f44336' },
                      { label: 'Volume', value: topic.volume },
                      { label: 'Trend', value: topic.trend, 
                        color: topic.trend.startsWith('+') ? '#4caf50' : '#f44336' }
                    ].map((item, i) => (
                      <Grid item xs={6} key={i}>
                        <Typography variant="caption" display="block">
                          {item.label}
                        </Typography>
                        <Typography 
                          variant="body1" 
                          sx={{ fontWeight: 'bold', color: item.color || 'inherit' }}
                        >
                          {item.value}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                  
                  <Button
                    variant="contained"
                    onClick={() => stake(topic.name)}
                    fullWidth
                    sx={{ mt: 3, bgcolor: '#6a1b9a', '&:hover': { bgcolor: '#4a148c' } }}
                  >
                    Invest in {topic.field}
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

export default App;