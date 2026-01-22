import CameraFeed from './CameraFeed';

function App() {
  const cameras = [
    { id: 'frontyard', label: 'Front Door' },
    { id: 'driveway', label: 'Driveway' },
    { id: 'backyard', label: 'Backyard' },
  ];

  const gridStyle = {
    display: 'grid',
    // Force exactly 2 columns. 
    // This makes the videos 50% of the screen width (Much bigger!)
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '8px',        // Reduced gap to save space
    padding: '8px',    // Reduced padding so videos go edge-to-edge
    backgroundColor: '#1a1a1a',
    minHeight: '100vh',
    alignContent: 'start', // Keeps them at the top
    fontFamily: 'system-ui, sans-serif'
  };

  return (
    <div style={gridStyle}>
      {cameras.map(cam => (
        <CameraFeed key={cam.id} streamName={cam.id} label={cam.label} />
      ))}
    </div>
  );
}

export default App;