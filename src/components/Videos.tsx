import React from 'react'
import { Stack, Box } from '@mui/material'
import VideoCard from './VideoCard'
export interface VideoProps {
    videos : any
}

const Videos = (props : VideoProps) => {
    console.log(props.videos)
  return (
    <Stack direction="row" flexWrap="wrap" justifyContent="start" gap={2}>
        {
            props.videos && props.videos.length > 0 ? (
                props.videos.map((item : any, idx : any) => {
                    // Safety check: ensure item exists
                    if (!item || !item.videoId) {
                        console.warn('Invalid video item:', item)
                        return null
                    }
                    return (
                        <Box key={item.videoId || idx}>
                            <VideoCard video={item} />
                        </Box>
                    )
                })
            ) : (
                <Box sx={{ color: '#fff' }}>No videos found</Box>
            )
        }
    </Stack >
  )
}

export default Videos
