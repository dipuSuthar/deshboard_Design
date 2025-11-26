import React from "react";
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
const LiveInsightsStrem = (props) => {
  const { liveStreamData, isoDateLocal } = props;
  return (
    <Paper
      elevation={2}
      fullwidth
      sx={{
        p: 3,
        borderRadius: 3,
        background: "#ffffff",
        minHeight: "450px",
        maxHeight: "450px",
        overflow: "auto",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        Live Stream Activity
      </Typography>
      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        Real-time campaign metrics from SSE
      </Typography>

      <Divider sx={{ my: 2 }} />

      <List sx={{ maxHeight: 260, overflowY: "auto" }}>
        {liveStreamData.length === 0 && (
          <Typography sx={{ color: "text.secondary", mt: 2 }}>
            Waiting for live updates…
          </Typography>
        )}

        {liveStreamData.map((item, idx) => (
          <React.Fragment key={idx}>
            <ListItem
              sx={{
                borderRadius: 2,
                mb: 1,
                bgcolor: "rgba(37,99,235,0.05)",
              }}
            >
              <ListItemText
                primary={`Impr: ${item.impressions}  •  Clicks: ${item.clicks}  •  Conv: ${item.conversions}`}
                secondary={
                  <>
                    Spend: ${item.spend} ― CTR: {item.ctr}% ― CPC: {item.cpc}
                    <br />
                    <span style={{ color: "#666" }}>
                      {isoDateLocal(item.timestamp)}
                    </span>
                  </>
                }
              />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </Paper>
  );
};

export default LiveInsightsStrem;
