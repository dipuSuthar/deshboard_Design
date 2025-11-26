import {
  Box,
  Paper,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  LinearProgress,
} from "@mui/material";

const CampaignDetails = (props) => {
  const { name, status, budget, daily_budget, platforms, created_at } =
    props.campaign;

  const dailyBudgetPercent = ((daily_budget / budget) * 100).toFixed(0);
  const statusColor =
    status === "active"
      ? "success"
      : status === "paused"
      ? "warning"
      : "default";

  return (
    <Paper
      elevation={2}
      fullwidth
      sx={{
        p: 2,
        borderRadius: 3,
        height: "100%",
        background: "#ffffff",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          {name}
        </Typography>
        <Chip
          label={status && status.toUpperCase()}
          color={statusColor}
          sx={{ fontWeight: "bold", fontSize: "1rem" }}
        />
      </Box>

      {/* KPI Cards */}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <Card
          sx={{
            flex: 1,
            textAlign: "center",
            p: 2,
            borderRadius: 3,
            backgroundColor: "#E8F5E9",
          }}
        >
          <CardContent>
            <Typography variant="subtitle2">Total Budget</Typography>
            <Typography variant="h6">${budget}</Typography>
          </CardContent>
        </Card>
        <Card
          sx={{
            flex: 1,
            textAlign: "center",
            p: 2,
            borderRadius: 3,
            backgroundColor: "#E3F2FD",
          }}
        >
          <CardContent>
            <Typography variant="subtitle2">Daily Budget</Typography>
            <Typography variant="h6">${daily_budget}</Typography>
          </CardContent>
        </Card>
        <Card
          sx={{
            flex: 1,
            textAlign: "center",
            p: 2,
            borderRadius: 3,
            backgroundColor: "#FFF3E0",
          }}
        >
          <CardContent>
            <Typography variant="subtitle2">Created At</Typography>
            <Typography variant="h6">
              {new Date(created_at).toLocaleDateString()}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Budget Progress Card */}
      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Daily Budget Utilization
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Box sx={{ flex: 1 }}>
              <LinearProgress
                variant="determinate"
                value={dailyBudgetPercent}
                sx={{ height: 10, borderRadius: 5, mb: 1, color: "#01855e" }}
              />
              <Typography variant="body2">
                {dailyBudgetPercent}% of Total Budget
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Platforms Card */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Platforms
          </Typography>
          <Stack direction="row" spacing={1}>
            {platforms &&
              platforms.map((platform) => (
                <Chip
                  key={platform}
                  label={platform.toUpperCase()}
                  color="secondary"
                />
              ))}
          </Stack>
        </CardContent>
      </Card>
    </Paper>
  );
};

export default CampaignDetails;
