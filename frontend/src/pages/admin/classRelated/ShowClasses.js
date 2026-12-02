import { useEffect, useState } from 'react';
import {
  IconButton, Box, Menu, MenuItem, ListItemIcon, Tooltip, Button, useTheme
} from '@mui/material';
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { BlueButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';
import PostAddIcon from '@mui/icons-material/PostAdd';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import AddCardIcon from '@mui/icons-material/AddCard';
import AddIcon from '@mui/icons-material/Add';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

const ShowClasses = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { sclassesList, loading, error, getresponse } = useSelector((state) => state.sclass);
  const { currentUser } = useSelector(state => state.user);

  const adminID = currentUser?._id;

  useEffect(() => {
    if (adminID) {
      dispatch(getAllSclasses(adminID, "Sclass"));
    }
  }, [adminID, dispatch]);

  if (error) {
    console.log(error);
  }

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const deleteHandler = () => {
    setMessage("Sorry, the delete functionality is restricted in demo mode.");
    setShowPopup(true);
  };

  const sclassColumns = [
    { id: 'name', label: 'Class Name', minWidth: 200 },
  ];

  const sclassRows = Array.isArray(sclassesList) && sclassesList.length > 0 ? sclassesList.map((sclass) => ({
    name: sclass.sclassName,
    id: sclass._id,
  })) : [];

  const SclassButtonHaver = ({ row }) => {
    const actions = [
      { icon: <PostAddIcon fontSize="small" color="primary" />, name: 'Add Subjects', action: () => navigate("/Admin/addsubject/" + row.id) },
      { icon: <PersonAddAlt1Icon fontSize="small" color="info" />, name: 'Add Students', action: () => navigate("/Admin/class/addstudents/" + row.id) },
    ];
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
        <BlueButton variant="contained" size="small" onClick={() => navigate("/Admin/classes/class/" + row.id)}>
          View Class
        </BlueButton>
        <ActionMenu actions={actions} />
        <Tooltip title="Delete class">
          <IconButton onClick={deleteHandler} size="small" sx={{ color: 'error.main' }}>
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    );
  };

  const ActionMenu = ({ actions }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    return (
      <>
        <Tooltip title="Quick actions">
          <Button
            onClick={(e) => setAnchorEl(e.currentTarget)}
            size="small"
            variant="outlined"
            endIcon={<MoreHorizIcon fontSize="small" />}
            sx={{ borderRadius: '8px', fontSize: '0.75rem', py: 0.5, px: 1.25 }}
          >
            Add
          </Button>
        </Tooltip>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={() => setAnchorEl(null)}
          onClick={() => setAnchorEl(null)}
          PaperProps={{
            elevation: 0,
            sx: {
              mt: 1,
              borderRadius: '12px',
              border: `1px solid ${theme.palette.divider}`,
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)',
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          {actions.map((action, idx) => (
            <MenuItem key={idx} onClick={action.action} sx={{ py: 1, px: 2, fontSize: '0.84rem' }}>
              <ListItemIcon>{action.icon}</ListItemIcon>
              {action.name}
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  };

  const actions = [
    {
      icon: <AddCardIcon color="primary" />, name: 'Add New Class',
      action: () => navigate("/Admin/addclass")
    },
    {
      icon: <DeleteOutlineIcon color="error" />, name: 'Delete All Classes',
      action: deleteHandler
    },
  ];

  return (
    <Box sx={{ pb: 4 }}>
      <PageHeader
        title="Classes Management"
        subtitle="Organize academic grades, divisions, and class-level rosters."
        icon={<ClassOutlinedIcon />}
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addclass")}>
            Create New Class
          </Button>
        }
      />

      {loading ? (
        <LoadingState variant="table" rows={5} />
      ) : getresponse || sclassRows.length === 0 ? (
        <EmptyState
          icon={<ClassOutlinedIcon fontSize="large" />}
          title="No Classes Added Yet"
          description="Create your first academic class or grade section to start enrolling students and subjects."
          action={
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addclass")}>
              Add First Class
            </Button>
          }
        />
      ) : (
        <>
          <TableTemplate buttonHaver={SclassButtonHaver} columns={sclassColumns} rows={sclassRows} title="Classes Directory" />
          <SpeedDialTemplate actions={actions} />
        </>
      )}
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ShowClasses;
