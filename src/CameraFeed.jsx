import { useEffect, useRef } from 'react';

export default function CameraFeed({ streamName, label }) {
    const videoRef = useRef(null);

    useEffect(() => {
        const pc = new RTCPeerConnection({
            iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
        });

        pc.addTransceiver('video', { direction: 'recvonly' });

        pc.createOffer().then(offer => {
            pc.setLocalDescription(offer);
            // Note the URL: We use a relative path '/api/webrtc' because 
            // the app will be hosted by go2rtc itself!
            return fetch(`/api/webrtc?src=${streamName}`, {
                method: 'POST',
                body: offer.sdp
            });
        })
            .then(res => res.text())
            .then(answer => pc.setRemoteDescription({ type: 'answer', sdp: answer }));

        pc.ontrack = (event) => {
            if (videoRef.current) videoRef.current.srcObject = event.streams[0];
        };
    }, [streamName]);

    const styles = {
        container: {
            backgroundColor: '#222',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid #444',
            display: 'flex',
            flexDirection: 'column'
        },
        header: {
            padding: '10px',
            backgroundColor: '#111',
            color: 'white',
            fontWeight: 'bold',
            borderBottom: '1px solid #333'
        },
        video: {
            width: '100%',
            display: 'block',
            aspectRatio: '16/9',
            backgroundColor: 'black'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>{label}</div>
            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                controls
                style={styles.video}
            />
        </div>
    );
}