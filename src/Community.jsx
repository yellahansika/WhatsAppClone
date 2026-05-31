import { useWhatsApp } from "./WhatsAppContext";
import { Avatar, Divider } from "./UIComponents";
import GroupsIcon from "@mui/icons-material/Groups";
import CampaignIcon from "@mui/icons-material/Campaign";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const Community = () => {
  const { communities } = useWhatsApp();

  return (
    <div className="community-container">
      {/* Intro / Create New Community Section */}
      <div className="community-header-banner">
        <div className="community-icon-bg">
          <GroupsIcon sx={{ fontSize: 48, color: "white" }} />
        </div>
        <h2>Introducing communities</h2>
        <p>
          Easily organize your related groups and send announcements. Now, your
          communities, like neighborhoods or schools, can have their own space.
        </p>
        <button className="start-community-btn">Start your community</button>
      </div>

      <Divider />

      {/* List of Joined Communities */}
      <div className="communities-list">
        {communities.map((comm) => (
          <div key={comm.id} className="community-group-wrapper">
            {/* Community Header */}
            <div className="list-item community-title-row">
              <div className="community-avatar-wrapper">
                <Avatar src={comm.avatar} alt={comm.name} size="40px" />
              </div>
              <div className="item-content">
                <div className="item-header">
                  <span className="item-title" style={{ fontWeight: "600" }}>
                    {comm.name}
                  </span>
                </div>
              </div>
            </div>

            <Divider />

            {/* Announcements Channel */}
            <div className="list-item announcement-row">
              <div className="announcement-icon-wrapper">
                <CampaignIcon sx={{ color: "#00a884", fontSize: 24 }} />
              </div>
              <div className="item-content">
                <div className="item-header">
                  <span className="item-title">Announcements</span>
                  <span className="item-time">Yesterday</span>
                </div>
                <div className="item-subtitle">{comm.description}</div>
              </div>
            </div>

            <Divider />

            {/* View all groups button */}
            <div className="list-item view-all-groups">
              <div className="item-content" style={{ paddingLeft: "60px" }}>
                <span style={{ color: "#54656f", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                  View all groups <ArrowForwardIosIcon sx={{ fontSize: 12 }} />
                </span>
              </div>
            </div>
            
            <div className="community-spacer"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;