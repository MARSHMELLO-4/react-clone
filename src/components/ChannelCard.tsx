import React from 'react'
import { Box, Typography, CardMedia } from '@mui/material'
import { Link } from 'react-router-dom'

interface ChannelCardProps {
  channel: any
}

const ChannelCard = ({ channel }: ChannelCardProps) => {
  if (!channel) return null
  
  const { channelId, title, avatar } = channel
  const channelAvatar = avatar?.[0]?.url

  return (
    <Link to={`/channel/${channelId}`} style={{ textDecoration: 'none' }}>
      <Box sx={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '360px' }}>
        {channelAvatar && (
          <CardMedia
            component="img"
            image={channelAvatar}
            alt={title}
            sx={{
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              backgroundColor: '#cacaca',
              mb: 2
            }}
          />
        )}
        <Typography variant="subtitle1" fontWeight={600} sx={{ color: '#fff', textAlign: 'center' }}>
          {title || 'Unknown Channel'}
        </Typography>
      </Box>
    </Link>
  )
}

export default ChannelCard
