import React from 'react'
import { Box, Typography, CardMedia } from '@mui/material'
import { Link } from 'react-router-dom'

interface VideoCardProps {
  video: any
}

const VideoCard = ({ video }: VideoCardProps) => {
  if (!video) return null
  
  const { videoId, title, thumbnails, author, stats } = video
  const thumbnail = thumbnails?.[0]?.url

  return (
    <Link to={`/video/${videoId}`} style={{ textDecoration: 'none' }}>
      <Box sx={{ cursor: 'pointer', width: '360px' }}>
        {thumbnail && (
          <CardMedia
            component="img"
            image={thumbnail}
            alt={title}
            sx={{
              width: '100%',
              height: '202px',
              borderRadius: '12px',
              backgroundColor: '#cacaca',
            }}
          />
        )}
        <Typography variant="body2" fontWeight={500} sx={{ color: '#fff', mt: 1 }}>
          {title?.substring(0, 60) || 'No title'}
        </Typography>
        <Typography variant="caption" sx={{ color: '#aaa' }}>
          {author?.title || 'Unknown channel'}
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Typography variant="caption" sx={{ color: '#aaa' }}>
            {stats?.views ? `${(stats.views / 1000).toFixed(0)}K views` : '0 views'}
          </Typography>
        </Box>
      </Box>
    </Link>
  )
}

export default VideoCard
