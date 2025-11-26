import {
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";
const CampaignList = (props) => {
  const {
    filteredCampaigns,
    page,
    paged,
    handleSelectCampaign,
    selectedCampaignId,
    isoDateLocal,
    setPage,
    pageSize,
  } = props;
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
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Campaigns
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          {filteredCampaigns.length} results
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <List sx={{ maxHeight: 360, overflowY: "auto" }}>
        {paged
          ? paged.map((c) => (
              <>
                <ListItem
                  key={c.id}
                  button
                  selected={c.id === selectedCampaignId}
                  onClick={() => handleSelectCampaign(c.id)}
                  sx={{
                    borderRadius: 2,
                    mb: 1,
                    backgroundColor:
                      c.id === selectedCampaignId ? "#01855e33" : "",
                  }}
                >
                  <ListItemText
                    primary={c.name}
                    secondary={c.platforms.join(", ")}
                  />
                  <Box sx={{ textAlign: "right", minWidth: 90 }}>
                    <Typography variant="subtitle2">{c.status}</Typography>
                    <Typography variant="caption">
                      {isoDateLocal(c.created_at)}
                    </Typography>
                  </Box>
                </ListItem>
                <Divider />
              </>
            ))
          : ""}
      </List>

      {/* Pagination */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 1,
          mt: 2,
        }}
      >
        <Button
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          variant="outlined"
        >
          Prev
        </Button>
        <Button
          disabled={page * pageSize >= filteredCampaigns.length}
          onClick={() => setPage((p) => p + 1)}
          variant="outlined"
        >
          Next
        </Button>
      </Box>
    </Paper>
  );
};

export default CampaignList;
