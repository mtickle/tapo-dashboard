import CameraFeed from './CameraFeed';

function App() {
  // Update the IDs to match the new "_sub" routes in go2rtc.yaml
  const cameras = [
    { id: 'frontyard_sub', label: 'Front' },
    { id: 'driveway_sub', label: 'Driveway' },
    { id: 'backyard_sub', label: 'Back' },
  ];

  const gridStyle = {
    display: 'grid',
    // Force exactly 3 columns based on your CSS comment
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '8px',
    padding: '8px',
    backgroundColor: '#1a1a1a',
    minHeight: '100vh',
    alignContent: 'start',
    fontFamily: 'system-ui, sans-serif'
  };

  return (
    <div style={gridStyle}>
      {cameras.map(cam => (
        <CameraFeed
          key={cam.id}
          streamName={cam.id}
          label={cam.label}
        />
      ))}
    </div>
  );
}

export default App;