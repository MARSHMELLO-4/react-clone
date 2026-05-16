import React from "react";
import { Stack } from "@mui/material";
import { categories } from "../utils/contants";

export interface SideBarProps {
  selectedCategory : String,
  setSelectedCategory : React.Dispatch<React.SetStateAction<string>>
}

const Sidebar = (props : SideBarProps) => {
  return (
    <Stack
      direction="row"
      sx={{
        overflowY: "auto",
        height: { xs: "auto", md: "95%" },
        flexDirection: { md: "column" },
      }}
    >
      {categories.map((category) => (
        <button
          className="category-btn"
          style={{
            background:
              category.name === props.selectedCategory ? "#FC1503" : "white",
          }}
          key={category.name}
          onClick={() => {
            props.setSelectedCategory(category.name)
          }}
        >
          <span style={{
            color : category.name === props.selectedCategory ? 'white'
 : 'red', marginRight : '15px', 
 }} >{category.name}</span>
        </button>
      ))}
    </Stack>
  );
};

export default Sidebar;
