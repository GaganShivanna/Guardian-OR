import { Card, CardContent, Typography, Box } from "@mui/material";

const KPIBox = ({ icon: Icon, label, value, subtitle, color }) => {
  const colors = {
    red: "#fee2e2",
    blue: "#e0f2fe",
    green: "#dcfce7",
    orange: "#ffedd5",
  };

  return (
    <Card sx={{ backgroundColor: colors[color], borderRadius: 3 }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2} mb={2}>
          <Icon />
          <Typography variant="overline">{label}</Typography>
        </Box>

        <Typography variant="h3" fontWeight="bold">
          {value}
        </Typography>

        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default KPIBox;
