import React from "react";
import { Grid, Paper, Typography } from "@mui/material";
const GlobalInsights = (props) => {
  const { globalInsights, formatNumber, isoDateLocal } = props;
  return (
    <Paper
      elevation={3}
      fullwidth
      sx={{
        p: 3,
        borderRadius: 3,
        background: "linear-gradient(145deg,#ffffff,#f3f4f6)",
      }}
    >
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Global Insights
      </Typography>

      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        ${formatNumber(globalInsights.total_spend) || 0}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
        Updated: {isoDateLocal(globalInsights.timestamp)}
      </Typography>

      <Grid container spacing={2}>
        {[
          {
            label: "Total Campaigns",
            value: globalInsights.total_campaigns || 0,
            color: "rgba(37,99,235,0.06)",
          },
          {
            label: "Active",
            value: globalInsights.active_campaigns || 0,
            color: "rgba(99,102,241,0.06)",
          },
          {
            label: "Paused",
            value: globalInsights.paused_campaigns || 0,
            color: "rgba(99,102,241,0.06)",
          },
          {
            label: "Conversions",
            value: formatNumber(globalInsights.total_conversions || 0),
            color: "rgba(34,197,94,0.06)",
          },
          {
            label: "Avg CTR",
            value: `${globalInsights.avg_ctr || 0}%`,
            color: "rgba(239,68,68,0.06)",
          },
          {
            label: "Avg CTR",
            value: `${globalInsights.avg_ctr || 0}%`,
            color: "rgba(239,68,68,0.06)",
          },
        ].map((card, i) => (
          <Grid size={{ xs: 2 }} key={i}>
            <Paper
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: card.color,
                textAlign: "center",
              }}
            >
              <Typography variant="caption">{card.label}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {card.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default GlobalInsights;
