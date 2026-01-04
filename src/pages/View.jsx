import { Box, Typography } from '@mui/material'
import React, { useState } from 'react'
import FlotingAddButton from '../components/FlotingAddButton'
import ExpenseTable from '../components/Table'
import axios from 'axios';
import { useEffect } from 'react';
import { baseUrl } from '../api';

export default function View() {
  const[ allExpenses,setAllExpenses]=useState([]);
  const fetchAllExpenses=async()=>{
    try {
      const res= await axios.get(`${baseUrl}/api/expense/view-all`);
      // console.log(res.data);
      if (res.data.success) {
        setAllExpenses(res.data.expenses);
        
      } 
      
    } catch (error) {
      console.log(error);
      
    }
  };
  useEffect(()=>{
    fetchAllExpenses();
  },[])
  // console.log(allExpenses);
  
  return (
    <Box>
        <Box sx={{textAlign:"center"}}>
            <Typography variant="h4">
                Expense List

            </Typography>
        </Box>
        <Box sx={{p:2}}>
            <ExpenseTable allExpenses={allExpenses} fetchAllExpenses={fetchAllExpenses}/>
            <FlotingAddButton/>

        </Box> 
    </Box>
  )
}
