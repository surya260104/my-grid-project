import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Grid,
  Paper,
  IconButton,
  Box,
} from "@mui/material";
import { BarChart, LineChart, Line, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import PeopleIcon from "@mui/icons-material/People";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const data = [
  { name: "Jan", users: 400, sales: 2400 },
  { name: "Feb", users: 300, sales: 1398 },
  { name: "Mar", users: 200, sales: 9800 },
  { name: "Apr", users: 278, sales: 3908 },
  { name: "May", users: 189, sales: 4800 },
  { name: "Jun", users: 239, sales: 3800 },
];

function App() {
  return (
    <Box sx={{ flexGrow: 1, background: "#f0f2f5", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar position="sticky" sx={{ background: "#1e88e5", mb: 3 }}>
        <Toolbar>
          <IconButton edge="start" color="inherit">
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Pro React Dashboard
          </Typography>
          <DashboardIcon sx={{ mr: 2 }} />
          <SettingsIcon />
        </Toolbar>
      </AppBar>

      {/* Main Dashboard Grid */}
      <Grid container spacing={2} sx={{ p: 3 }}>
        {/* Stat Cards */}
        {[
          { title: "Users", value: "1,245", icon: <PeopleIcon fontSize="large" color="primary" /> },
          { title: "Revenue", value: "₹85,000", icon: <TrendingUpIcon fontSize="large" color="success" /> },
          { title: "Growth", value: "94%", icon: <BarChart fontSize="large" color="secondary" /> },
        ].map((card, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Paper sx={{ p: 3, textAlign: "center", borderRadius: 3, boxShadow: 4 }}>
                {card.icon}
                <Typography variant="h6" sx={{ mt: 1 }}>
                  {card.title}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  {card.value}
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        ))}

        {/* Charts Section */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Monthly Sales Overview
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#1e88e5" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              User Growth
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users" fill="#43a047" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Footer */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Paper sx={{ p: 2, textAlign: "center", borderRadius: 3, mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                © 2025 Pro React Dashboard | Built with ❤️ using Material UI, Recharts & Framer Motion
              </Typography>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
}

export default App;
