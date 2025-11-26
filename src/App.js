import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Container,
  CssBaseline,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  createTheme,
  ThemeProvider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BarChartIcon from "@mui/icons-material/BarChart";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import GlobalInsights from "./components/GlobalInsights";
import CampaignList from "./components/CampaignList";
import CampaignDetails from "./components/CampaignDetails";
import Insights from "./components/Insights";
import LiveInsightsStrem from "./components/liveInsightsStrem";

// ------------------ CONFIG ------------------
const API_BASE = "https://mixo-fe-backend-task.vercel.app";

export default function Dashboard() {
  // Data state
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaignId, setSelectedCampaignId] = useState();
  const [globalInsights, setGlobalInsights] = useState([]);
  const [campaignInsights, setCampaignInsights] = useState([]);
  const [campaign, setCampaign] = useState([]);
  console.log(globalInsights);
  const [liveStreamData, setLiveStreamData] = useState([]);

  // UI state
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 6;
  function isoDateLocal(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleString();
  }
  function formatNumber(n) {
    if (n == null) return "—";
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
    if (n >= 1_000) return (n / 1_000).toFixed(1) + "k";

    return String(n);
  }
  // Fetch initial data (if API configured)
  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        if (!API_BASE) return; // use mock

        const fetchOptions = {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        };

        // fetch campaigns
        const res = await fetch(`${API_BASE}/campaigns`, fetchOptions);
        const globleInsights = await fetch(
          `${API_BASE}/campaigns/insights`,
          fetchOptions
        );
        const json = await res.json();
        const insightsJson = await globleInsights.json();
        if (!mounted) return;
        setGlobalInsights(insightsJson.insights || []);
        setCampaigns(json.campaigns || []);
        console.log(json.campaigns[0].id);
        setSelectedCampaignId(json.campaigns[0].id);
      } catch (err) {
        console.warn(err);
      }
    }

    load();
    return () => (mounted = false);
  }, []);

  const filteredCampaigns = useMemo(() => {
    return campaigns
      .filter((c) =>
        statusFilter === "all" ? true : c.status === statusFilter
      )
      .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));
  }, [campaigns, statusFilter, query]);

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredCampaigns.slice(start, start + pageSize);
  }, [filteredCampaigns, page]);

  // select campaign handler
  function handleSelectCampaign(id) {
    setSelectedCampaignId(id);
    if (API_BASE) {
      fetch(`${API_BASE}/campaigns/${id}`)
        .then((r) => r.json())
        .then((j) => setCampaign(j.campaign || []))
        .catch(console.warn);
      fetch(`${API_BASE}/campaigns/${id}/insights`)
        .then((r) => r.json())
        .then((j) => setCampaignInsights(j.insights || {}))
        .catch(console.warn);
    } else {
      console.log("Somthing went to wrong");
    }
  }

  // layout theme
  const muiTheme = createTheme({
    palette: { mode: "light" },
    typography: { fontFamily: "Inter, Roboto, Arial" },
  });
  useEffect(() => {
    if (!selectedCampaignId) return;

    // RESET chart when changing campaign
    setCampaignInsights([]);
    handleSelectCampaign(selectedCampaignId);

    // Fetch initial API data
    const fetchInitial = async () => {
      try {
        const res = await fetch(
          `${API_BASE}/campaigns/${selectedCampaignId}/insights`
        );
        const json = await res.json();

        // Convert to consistent format
        const base = json.insights || json;

        setCampaignInsights(base);
      } catch (err) {
        console.error("Initial API Error", err);
      }
    };

    fetchInitial();

    // Start SSE live stream
    const eventSource = new EventSource(
      `${API_BASE}/campaigns/${selectedCampaignId}/insights/stream`
    );

    eventSource.onmessage = (e) => {
      const data = JSON.parse(e.data);

      setLiveStreamData((prev) => [data, ...prev].slice(0, 20)); // keep only latest 20
    };

    eventSource.onerror = () => eventSource.close();

    return () => eventSource.close();
  }, [selectedCampaignId]);

  console.log(setCampaignInsights);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />

      <Box
        sx={{
          display: "flex",
          height: "100vh",
          overflow: "hidden",
          bgcolor: "background.default",
        }}
      >
        {/* Sidebar */}
        <Box
          sx={{
            width: 260,
            bgcolor: "#01855e",
            color: "white",
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            position: "sticky",
            top: 0,
            left: 0,
            overflow: "hidden",
          }}
        >
          <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 2 }}>
            <img
              src={"REF_IMAGE"}
              alt="logo"
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                objectFit: "cover",
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              E SHOP
            </Typography>
          </Box>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

          <Box sx={{ p: 2, flex: 1, height: "100%", overflowY: "auto" }}>
            <List>
              <ListItem button selected>
                <ListItemIcon>
                  <DashboardIcon sx={{ color: "white" }} />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography sx={{ color: "white" }}>Dashboard</Typography>
                  }
                />
              </ListItem>

              <ListItem button>
                <ListItemIcon>
                  <ShoppingCartIcon sx={{ color: "white" }} />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography sx={{ color: "white" }}>Sales</Typography>
                  }
                />
              </ListItem>

              <ListItem button>
                <ListItemIcon>
                  <BarChartIcon sx={{ color: "white" }} />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography sx={{ color: "white" }}>Analytics</Typography>
                  }
                />
              </ListItem>

              <ListItem button>
                <ListItemIcon>
                  <PeopleIcon sx={{ color: "white" }} />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography sx={{ color: "white" }}>Customers</Typography>
                  }
                />
              </ListItem>
            </List>
          </Box>

          <Box
            sx={{
              p: 2,
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <ListItem button>
              <ListItemIcon>
                <SettingsIcon sx={{ color: "white" }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography sx={{ color: "white" }}>Settings</Typography>
                }
              />
            </ListItem>

            <ListItem button>
              <ListItemIcon>
                <LogoutIcon sx={{ color: "white" }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography sx={{ color: "white" }}>Logout</Typography>
                }
              />
            </ListItem>
          </Box>
        </Box>

        {/* Main area */}
        <Box
          sx={{
            flex: 1,
            height: "100vh",
            overflowY: "auto",
            px: 3,
            pt: 3,
            pb: 5,
          }}
        >
          <Container maxWidth="xl">
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <GlobalInsights
                  globalInsights={globalInsights}
                  formatNumber={formatNumber}
                  isoDateLocal={isoDateLocal}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <CampaignList
                  filteredCampaigns={filteredCampaigns}
                  page={page}
                  paged={paged}
                  handleSelectCampaign={handleSelectCampaign}
                  selectedCampaignId={selectedCampaignId}
                  isoDateLocal={isoDateLocal}
                  setPage={setPage}
                  pageSize={pageSize}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <CampaignDetails campaign={campaign} />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Insights
                  campaigns={campaigns}
                  campaignInsights={campaignInsights}
                  formatNumber={formatNumber}
                  isoDateLocal={isoDateLocal}
                  selectedCampaignId={selectedCampaignId}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <LiveInsightsStrem
                  liveStreamData={liveStreamData}
                  isoDateLocal={isoDateLocal}
                />
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
