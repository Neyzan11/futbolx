const PLAYER_PHOTOS = {};
        function photoFor(name) {
            if (!name) return '';
            if (PLAYER_PHOTOS[name]) return PLAYER_PHOTOS[name];
            const lower = name.toLowerCase();
            for (const k of Object.keys(PLAYER_PHOTOS)) {
                if (lower.indexOf(k.toLowerCase()) !== -1 || k.toLowerCase().indexOf(lower) !== -1) return PLAYER_PHOTOS[k];
                const parts = k.toLowerCase().split(/\s+/);
                if (parts.some(p => p.length > 3 && lower.indexOf(p) !== -1)) return PLAYER_PHOTOS[k];
            }
            return '';
        }
