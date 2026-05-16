import React from "react";
import { useState, useEffect } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { fetchFromApi } from '../utils/fetchFromApi'
import Sidebar from "./Sidebar";
import { Videos } from "./helper";
const Feed = () => {

  const [selectedCategory, setSelectedCategory] = useState('New')
  const [videos, setVideos] = useState([])
  useEffect(()=>{

    fetchFromApi(`search?part=snippet&q=${selectedCategory}`).then((data) => {
      if (data && data.contents) {
        console.log('Videos fetched:', data.contents)
        // Extract video objects from contents array
        const videoList = data.contents.map((item: any) => item.video)
        setVideos(videoList)
      } else {
        setVideos([])
      }
    })
  },[selectedCategory])

  return (
    <Stack
      sx={{
        flexDirection: {
          sx: "column",
          md: "row",
        },
      }}
    >
      <Box
        sx={{
          height: {
            xs: "auto",
            md: "92vh",
          },
          borderRight: "1px solid #3d3d3d",
          px: {
            xs: 0,
            md: 2,
          },
        }}
      >
        <Sidebar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
        <Typography
          className="copyright"
          variant="body2"
          sx={{
            mt: 1.5,
            color: "#fff",
          }}
        >
          CopyRight 2026 JSM Media
        </Typography>
      </Box>
      <Box
        p={2}
        sx={{
          overflowy: "auto",
          height: "90vh",
          flex: 2,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={2}
          sx={{
            color: "white",
          }}
        >
          {selectedCategory} <span style={{ color: "#F31503" }}>Videos</span>
        </Typography>
        <Videos videos={videos}/>
      </Box>
    </Stack>
  );
};

export default Feed;
