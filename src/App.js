import { useState } from 'react';
import { 
  Button, Card, Typography, Box, CircularProgress, 
  Grid, Avatar, Divider, Paper, Chip, Dialog,
  DialogTitle, DialogContent, DialogActions 
} from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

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
  const [stakingTopic, setStakingTopic] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const connectWallet = () => {
    setWallet('0x742d...35a1');
  };

  const activateAgent = () => {
    setLoading(true);
    setTimeout(() => {
      setAgentActive(true);
      setLoading(false);
    }, 1500);
  };

  const startStaking = (topic) => {
    setStakingTopic(topic);
    setShowConfirmation(true);
  };

  const confirmStake = () => {
    setShowConfirmation(false);
    setTimeout(() => {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <Box sx={{ p: 4, maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        mb: 4
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar 
            src="/logo1.png" 
            sx={{ 
              width: 60, 
              height: 60, 
              mr: 2,
              bgcolor: 'primary.main',
              color: 'white'
            }}
          >
            DS
          </Avatar>
          <Avatar 
            src="/logo2.png" 
            sx={{ 
              width: 60, 
              height: 60,
              bgcolor: 'secondary.main',
              color: 'white'
            }}
          >
            TRAC
          </Avatar>
        </Box>
        
        {!wallet ? (
          <Button 
            variant="contained" 
            onClick={connectWallet}
            startIcon={<AccountBalanceWalletIcon />}
            sx={{ 
              bgcolor: '#6a1b9a',
              '&:hover': { bgcolor: '#4a148c' }
            }}
          >
            Connect Wallet
          </Button>
        ) : (
          <Chip 
            label={wallet} 
            color="secondary" 
            variant="outlined"
            sx={{ fontFamily: 'monospace' }}
          />
        )}
      </Box>

      {/* Project Intro */}
      {!agentActive && (
        <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            DeSci Investment Platform
          </Typography>
          <Typography paragraph>
            Discover high-impact scientific research opportunities and earn yields through 
            decentralized staking. Our AI agent analyzes 6 key scientific fields to identify 
            the most promising investments.
          </Typography>
          <Typography paragraph sx={{ mb: 3 }}>
            Click below to analyze current trends:
          </Typography>
          <Button
            variant="contained"
            onClick={activateAgent}
            startIcon={<ScienceIcon />}
            disabled={loading}
            sx={{ 
              bgcolor: '#009688',
              '&:hover': { bgcolor: '#00796b' },
              minWidth: 200
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Analyze Trends'}
          </Button>
        </Paper>
      )}

      {/* Results Grid */}
      {agentActive && (
        <Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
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
                  <Chip 
                    label={topic.field} 
                    color="primary" 
                    size="small" 
                    sx={{ mb: 1 }} 
                  />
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
                          sx={{ 
                            fontWeight: 'bold', 
                            color: item.color || 'inherit',
                            fontSize: '0.9rem'
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                  
                  <Button
                    variant="contained"
                    onClick={() => startStaking(topic)}
                    fullWidth
                    sx={{ 
                      mt: 3, 
                      bgcolor: '#6a1b9a',
                      '&:hover': { bgcolor: '#4a148c' }
                    }}
                  >
                    Stake 100 TRAC
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {/* Fake Wallet Confirmation */}
      <Dialog open={showConfirmation} onClose={() => setShowConfirmation(false)}>
        <DialogTitle>Confirm Transaction</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            You are staking 100 TRAC in:
          </Typography>
          <Typography variant="h6" color="primary" sx={{ my: 2 }}>
            {stakingTopic?.name}
          </Typography>
          <Box sx={{ 
            bgcolor: '#f5f5f5', 
            p: 2, 
            borderRadius: 1,
            fontFamily: 'monospace',
            fontSize: '0.8rem'
          }}>
            <div>From: {wallet}</div>
            <div>To: DeSciStakingPool</div>
            <div>Network: Gnosis Chain</div>
            <div>Gas: ~0.01 xDAI</div>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowConfirmation(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={confirmStake}
            startIcon={<AccountBalanceWalletIcon />}
            sx={{ bgcolor: '#6a1b9a' }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Notification */}
      <Dialog open={showSuccess} onClose={() => setShowSuccess(false)}>
        <DialogContent sx={{ 
          textAlign: 'center', 
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <CheckCircleIcon sx={{ 
            fontSize: 60, 
            color: '#4caf50', 
            mb: 2 
          }} />
          <Typography variant="h5" gutterBottom>
            Transaction Successful!
          </Typography>
          <Typography>
            100 TRAC staked in <strong>{stakingTopic?.name}</strong>
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
            Transaction hash: 0x742d...35a1
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

export default App;