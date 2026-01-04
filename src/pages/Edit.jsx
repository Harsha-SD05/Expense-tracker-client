import { Box, Button, FormControl, InputBase, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from "axios";
import { toast } from 'react-toastify';
import { baseUrl } from '../api';
export default function Edit() {
  // const params =useParams();
  // console.log(params.id)
  const{id}=useParams();
  const navigate = useNavigate();
  const [formData, setformData] = useState({
    title: "",
    amount: 0,
    category: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const fetchSingleExpense=async()=>{
    try {
      const res=await axios.get( `${baseUrl}/api/expense/view/${id}`);
      // console.log(res.data);
      if (res.data.success) {
        setformData(res.data.expenseDetails);
      } else {
        toast.error(res.data.message);
      }
      
    } catch (error) {
      console.log(error);
      
    }
  };
  useEffect(()=>{
    fetchSingleExpense();

  },[])
  // console.log(formData);
  const handleSubmit = async () => {
    // console.log(formData);
    setIsLoading(true);
    try {
      const res = await axios.put(`${baseUrl}/api/expense/edit/${id}`, formData);
      // console.log(res);
      if (res.data.success) {
        toast.success(res.data.message)
        setTimeout(() => {
          navigate("/");

        }, 2000);
      } else {
        toast.error(res.data.message)
      }


    } catch (error) {
      console.log(error);

    }
    finally {
      setTimeout(() => {

        setIsLoading(false);

      }, 2000);
    }
  }
  return (
    <Box>
      <Box sx={{ textAlign: "center" }}>
        <Typography variant='h4'> Add expenses</Typography>
      </Box>
      <Box sx={{ p: 4, display: "flex", backgroundColor: "black", justifyContent: "center", alignItems: "center" }}>
        <Paper sx={{ width: "70%", p: 3, boxShadow: "5px 5px 10px 5px  grey inset" }}>
          <TextField value={formData.title} fullWidth onChange={(e) => setformData({ ...formData, title: e.target.value })} label="Enter expense title" placeholder="enter expense title here" sx={{ mb: 2, boxShadow: "5px 5px 10px 5px  grey inset" }} />
          <TextField value={formData.amount} fullWidth onChange={(e) => setformData({ ...formData, amount: e.target.value })} type="number" label="Enter expense amount" placeholder="enter expense amount here" sx={{ mb: 2, boxShadow: "5px 5px 10px 5px  grey inset" }} />

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="demo-simple-select-label">select expense category</InputLabel>
            <Select
              value={formData.category}

              labelId="demo-simple-select-label"
              id="demo-simple-select"
              // value={age}
              onChange={(e) => setformData({ ...formData, category: e.target.value })}
              label="select expense category"
              // onChange={handleChange}
              sx={{ mb: 2, boxShadow: "2px 2px 10px 2px  black inset" }}
            >
              <MenuItem value={"transport"}>transport</MenuItem>
              <MenuItem value={"food"}>food</MenuItem>
              <MenuItem value={"category"}>other</MenuItem>
            </Select>
          </FormControl>
          <Button onClick={handleSubmit} sx={{ mb: 1, boxShadow: "5px 5px 10px 5px  black inset" }} variant='contained' fullWidth loading={isLoading}>Submit</Button>
          <Button component={Link} to="/" sx={{ mb: 1, boxShadow: "2px 2px 10px 2px  blue inset" }} variant='outlined' color="secondary" fullWidth>View Entries</Button>
        </Paper>
      </Box>
    </Box>
  )
}
