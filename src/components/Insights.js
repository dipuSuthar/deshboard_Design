import React from "react";
import { Box, Paper, Typography, Grid, Divider } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
const Insights = (props) => {
  const {
    campaigns,
    campaignInsights,
    formatNumber,
    isoDateLocal,
    selectedCampaignId,
  } = props;
  return (
    <Paper
      elevation={2}
      fullwidth
      sx={{
        p: 3,
        borderRadius: 3,
        background: "#ffffff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {(campaigns.find((x) => x.id === selectedCampaignId) || {}).name ||
              campaignInsights.name ||
              "-"}
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            ID: {campaignInsights.campaign_id || selectedCampaignId} • Updated:{" "}
            {isoDateLocal(campaignInsights.timestamp)}
          </Typography>
        </Box>

        <Box sx={{ textAlign: "right" }}>
          <Typography variant="h6" sx={{ color: "primary.main" }}>
            ${formatNumber(campaignInsights.spend)}
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            Spend
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Grid container spacing={2}>
        {[
          {
            label: "Impressions",
            value: campaignInsights.impressions,
          },
          { label: "Clicks", value: campaignInsights.clicks },
          {
            label: "Conversions",
            value: campaignInsights.conversions,
          },
          { label: "CTR", value: `${campaignInsights.ctr || 0}%` },
        ].map((item, i) => (
          <Grid size={{ xs: 6, md: 6 }} key={i}>
            <Paper
              fullwidth
              sx={{
                p: 2,
                borderRadius: 2,
                backgroundColor: "#fffffb",
              }}
            >
              <Typography variant="caption">{item.label}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {formatNumber(item.value)}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, height: 260 }}>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={[campaignInsights]}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="timestamp"
              tickFormatter={(v) => new Date(v).toLocaleTimeString()}
            />

            <YAxis />

            <Tooltip labelFormatter={(v) => new Date(v).toLocaleString()} />

            <Legend />

            <Line
              type="monotone"
              dataKey="impressions"
              stroke="#2563eb"
              name="Impressions"
              strokeWidth={2}
            />

            <Line
              type="monotone"
              dataKey="clicks"
              stroke="#16a34a"
              name="Clicks"
              strokeWidth={2}
            />

            <Line
              type="monotone"
              dataKey="conversions"
              stroke="#f59e0b"
              name="Conversions"
              strokeWidth={2}
            />

            <Line
              type="monotone"
              dataKey="spend"
              stroke="#dc2626"
              name="Spend"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};

export default Insights;
