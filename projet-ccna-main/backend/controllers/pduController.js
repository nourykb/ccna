exports.generatePDUHeaders = (req, res) => {
    const { level } = req.query;
    
    // Simulation d'encapsulation selon le point de la ville
    let headers = {
        L4: { protocol: "TCP", srcPort: 49152, dstPort: 80 },
        L3: { srcIP: "192.168.1.10", dstIP: "10.0.0.5", ttl: 64 },
        L2: { srcMAC: "00:50:79:66:68:00", dstMAC: "00:50:79:66:68:01" }
    };

    if (level > 2) {
        // Au niveau 3 (Routeur), on simule la ré-encapsulation
        headers.L2.srcMAC = "AA:BB:CC:00:11:22"; // MAC du Routeur
        headers.L3.ttl = 63; // Décrémentation du TTL
    }

    res.json(headers);
};