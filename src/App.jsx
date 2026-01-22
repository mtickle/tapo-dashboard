import CameraFeed from './CameraFeed';

function App() {
  const cameras = [
    { id: 'frontyard', label: 'Front Door' },
    { id: 'driveway', label: 'Driveway' },
    { id: 'garage', label: 'Garage' },
  ];

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '20px',
    padding: '20px',
    backgroundColor: '#1a1a1a',
    minHeight: '10vh',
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