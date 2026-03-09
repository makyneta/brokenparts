// ── RELEASE DATE ──
const RELEASE = new Date('2026-03-20T00:00:00');

// ── PLATFORM DATA ──
const PRESAVE_LINKS = {
    spotify: 'https://accounts.spotify.com/authorize?response_type=code&client_id=5a14783d79444ee9babd9176b256979e&scope=user-follow-modify+user-library-modify+playlist-modify-public+playlist-modify-private+user-read-email+user-read-private&redirect_uri=https%3A%2F%2Flnk.to%2F~%2Fprerelease%2Fspotify&state=bFVybD12bS5ncm91cCUyRmJyb2tlbi1wYXJ0cy14YXQtdSZzSWQ9ZjBlYjk2NTUtYjFkZS00OWE2LWI4OGQtN2ZlNGFlMTFhYTU1JnRJZD1jMDI3MGIyOS0zNWU5LTQ4OTUtYjcxNi00N2EwMTAwZDUwOTcmdT1odHRwcyUzQSUyRiUyRnZtLmdyb3VwJTJGYnJva2VuLXBhcnRzLXhhdC11JnZ0PTNjYWJjM2MwYWNmNWI4YmVmMmEzM2U0NDZkMjIzZTNkJnZ1PTY5YWY0ZDQ3Njc5MzAxLjM2NTQzMzM3JnJmPWRpcmVjdA==',
    apple: 'https://authorize.music.apple.com/woa?a=eyJ0aGlyZFBhcnR5SWNvblVSTCI6Imh0dHBzOi8vc3RhdGljLmFzc2V0bGFiLmlvL3JlZGlyZWN0b3ItcHJvZC80LjUuMTE2L2ltZy9pY29ucy9hcHBsZS1pY29uLTEyMHgxMjAucG5nIiwidGhpcmRQYXJ0eU5hbWUiOiJ2bS5ncm91cCIsInRoaXJkUGFydHlUb2tlbiI6ImV5SmhiR2NpT2lKRlV6STFOaUlzSW5SNWNDSTZJa3BYVkNJc0ltdHBaQ0k2SWxNNVVWbEJOMU5RTkVZaWZRLmV5SnBZWFFpT2pFM056TXdPVFl6TVRNc0ltVjRjQ0k2TVRjM016Y3dNVEV4TXl3aWFYTnpJam9pUnpVeVVFaFpSMFk1VENKOS5GTFlDeDV4SkNHRm1yT1N1M3JwRHJZY0F6cUlDVmtZeXViMFlIRXdoZGlheHc0TDhjc2Utb3ZfME9ZT3B2NXI1ZnFWbmdkNlE3OEFVZ3djUl91YnpwdyJ9&referrer=https%3A%2F%2Fvm.group%2Fbroken-parts-xat-u%3Fprerelease_service%3DSpotifyPreRelease%26prerelease_result%3Dsuccess%26has_email%3D1%26notification_id%3D7ebda9e6-daca-58de-8b9a-0806be3260dc%26prerelease_service_id%3Df0eb9655-b1de-49a6-b88d-7fe4ae11aa55%26show_presave_consent%3D1%26email%3DOWaSFHYS0MpxtvUFtF20O2Q5Kr8uk2ObCxApDpSZNw3i01YpU7vrMivZ5wqQMmjfq9%252FUuLs2kR%252Fxn2AcCMIfbxSuouUIGBDmNxn%252BeZnD6zetos5ntrCpvOkhQfg60feiCEadeocRdhqxDnV%252FBXIYXA%253D%253D%26visitor_uid%3D69af4d47679301.36543337%26visitor_token%3D3cabc3c0acf5b8bef2a33e446d223e3d%26prerelease_user_id%3DdIG4p9kohMgaRZ8OLAxtJCzgahYDeFmGwf0C7StmZf3XpZ94MH20ck8jGSBEEb9lM5%252FYuNVPBLkva8yOMYe%252BfhIBpWDnsRTHxdcmVgQQGf0nQqDCQRPGGd30ktVkS3gg72Mgvdo1JbCkVIZe%252F8EF8Q%253D%253D%26prerelease_user_name%3D4fsTs3IMVkuxD6c6P%252FrpC9k2TQ4wkKfB5GYWwtMNT50JG7GwI7stzc48XWo58tC237rp1R2WIzrL8Enka%252Bi%252B9tOCmVwLev7qkJ0JPrExtBH8eIUUGZDvT%252B%252Fy6N1IupRG%26prerelease_user_identifier%3D059b12bb-9a10-5971-82db-99ee447e8c3e%26lf_referrer%3Ddirect%26prerelease_country_code%3DNL&app=music&p=subscribe',
    youtube: 'https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=772283799845-9ni04mapb0pafg0mhtro97t6f2rk5jhu.apps.googleusercontent.com&scope=openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.profile+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fyoutube+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fmusic&redirect_uri=https%3A%2F%2Flnk.to%2F~%2Fprerelease%2Fyoutube&access_type=offline&prompt=consent&state=bFVybD12bS5ncm91cCUyRmJyb2tlbi1wYXJ0cy14YXQtdSZzSWQ9NWU0YzQyMzQtY2M3Mi00NDU0LWE2MGItMjg1YzM1ZGY0YjgwJnRJZD0zOTA2MTQyYi05NTkxLTQ2M2QtYjQyZS0xYTIwMjdkOWFmZTcmdT1odHRwcyUzQSUyRiUyRnZtLmdyb3VwJTJGYnJva2VuLXBhcnRzLXhhdC11JnZ0PTNjYWJjM2MwYWNmNWI4YmVmMmEzM2U0NDZkMjIzZTNkJnZ1PTY5YWY0ZDQ3Njc5MzAxLjM2NTQzMzM3JnJmPWRpcmVjdA==',
    deezer: 'https://connect.deezer.com/oauth/auth.php?app_id=384124&perms=basic_access%2Cemail%2Cmanage_library%2Cmanage_community%2Coffline_access&redirect_uri=https%3A%2F%2Flnk.to%2F~%2Fprerelease%2Fdeezer&state=bFVybD12bS5ncm91cCUyRmJyb2tlbi1wYXJ0cy14YXQtdSZzSWQ9ZmFlOTc2YzAtZWI0Ni00YjNlLWI4YWQtMGJlOTFlYWMxZDcwJnRJZD0zOTA2MTQyYi05NTkxLTQ2M2QtYjQyZS0xYTIwMjdkOWFmZTcmdT1odHRwcyUzQSUyRiUyRnZtLmdyb3VwJTJGYnJva2VuLXBhcnRzLXhhdC11JnZ0PTNjYWJjM2MwYWNmNWI4YmVmMmEzM2U0NDZkMjIzZTNkJnZ1PTY5YWY0ZDQ3Njc5MzAxLjM2NTQzMzM3JnJmPWRpcmVjdA==',
    tidal: 'https://login.tidal.com/authorize?client_id=sgHF2jeIMrbuvJ9l&response_type=code&redirect_uri=https%3A%2F%2Flnk.to%2F~%2Fprerelease%2Ftidal&lang=en&restrictSignup=true&geo=PT&campaignId=default&scope=r_usr&state=bFVybD12bS5ncm91cCUyRmJyb2tlbi1wYXJ0cy14YXQtdSZzSWQ9Y2M4ZWJhMTYtYzMzMC00OGVjLWJlYTItMmY3YTk4Y2JkMWMxJnRJZD0zOTA2MTQyYi05NTkxLTQ2M2QtYjQyZS0xYTIwMjdkOWFmZTcmdT1odHRwcyUzQSUyRiUyRnZtLmdyb3VwJTJGYnJva2VuLXBhcnRzLXhhdC11JnZ0PTNjYWJjM2MwYWNmNWI4YmVmMmEzM2U0NDZkMjIzZTNkJnZ1PTY5YWY0ZDQ3Njc5MzAxLjM2NTQzMzM3JnJmPWRpcmVjdA==',
};
const LISTEN_LINKS = {
    spotify: 'https://vm.group/broken-parts-xat-u/spotify',
    apple: 'https://vm.group/broken-parts-xat-u/apple-music',
    youtube: 'https://vm.group/broken-parts-xat-u/youtube',
    deezer: 'https://vm.group/broken-parts-xat-u/deezer',
    tidal: 'https://vm.group/broken-parts-xat-u/tidal',
};

const PLATFORMS = [
    {
        id: 'spotify',
        name: 'Spotify',
        icon: `<svg class="platform-icon" viewBox="0 0 24 24" fill="#1DB954"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`
    },
    {
        id: 'apple',
        name: 'Apple Music',
        icon: `<svg class="platform-icon" viewBox="0 0 24 24" fill="white"><path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.048-2.31-2.17-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026C4.786.07 4.043.15 3.34.428 2.004.958 1.04 1.88.475 3.208a4.93 4.93 0 00-.359 1.582c-.06.625-.079 1.252-.09 1.879V17.33c.011.627.03 1.254.09 1.879.061.516.175 1.026.359 1.505.574 1.472 1.607 2.386 3.104 2.805.5.143 1.012.207 1.527.24.686.045 1.374.054 2.062.054h9.27c.688 0 1.376-.01 2.062-.054.514-.033 1.026-.097 1.527-.24 1.496-.42 2.53-1.333 3.104-2.805.184-.479.298-.989.359-1.505.06-.625.079-1.252.09-1.879V8.67c-.011-.628-.03-1.254-.09-1.879zM15.73 8.042l-2.97 8.653H10.57l-1.63-5.437-1.63 5.437H5.13L2.16 8.042h2.53l1.81 5.87 1.69-5.87h2.16l1.69 5.87 1.81-5.87z"/></svg>`
    },
    {
        id: 'youtube',
        name: 'YouTube Music',
        icon: `<svg class="platform-icon" viewBox="0 0 24 24" fill="#FF0000"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>`
    },
    {
        id: 'deezer',
        name: 'Deezer',
        icon: `<svg class="platform-icon" viewBox="0 0 24 24" fill="#A238FF"><path d="M18.81 11.42H24v1.17h-5.19v-1.17zm0 2.42H24v1.17h-5.19v-1.17zM0 16.26h5.19v1.17H0v-1.17zm6.26-2.42h5.19v1.17H6.26v-1.17zm0 2.42h5.19v1.17H6.26v-1.17zm6.26-2.42h5.19v1.17h-5.19v-1.17zm0 2.42h5.19v1.17h-5.19v-1.17zm6.29-2.42H24v1.17h-5.19v-1.17zm-18.81 0h5.19v1.17H0v-1.17zm0-4.84h5.19v1.17H0v-1.17zm6.26 2.42h5.19v1.17H6.26v-1.17zm0-2.42h5.19v1.17H6.26v-1.17zm6.26 0h5.19v1.17h-5.19v-1.17zm6.29-2.42H24v1.17h-5.19V9.0zM0 9h5.19v1.17H0V9z"/></svg>`
    },
    {
        id: 'tidal',
        name: 'TIDAL',
        icon: `<svg class="platform-icon" viewBox="0 0 24 24" fill="white"><path d="M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996l4.004 4.004 4.004-4.004 4.004 4.004 4.004-4.004L19.996 11.996l4.004-4.004-4.004-4.004-3.984 3.984zM8.008 16.004l4.004-4.004 4.004 4.004-4.004 4.004z"/></svg>`
    }
];

// ── ARTIST DATA ──
const ARTISTS = {
    alius: {
        name: 'ALIUS',
        initial: 'A',
        // ALIUS PHOTO: coloca aqui o caminho para a foto, ex: 'photos/alius.jpg'
        photo: 'assets/images/alius.jpg',
        role: 'Artista',
        socials: [
            { platform: 'Instagram', handle: '@aliussounds', url: 'https://instagram.com/aliussounds', color: '#E1306C', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>` },
            { platform: 'Spotify', handle: 'ALIUS', url: 'https://open.spotify.com/artist/0OZHXLUlvJWfHKrdlHhkFU', color: '#1DB954', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>` },
        ]
    },
    nickz: {
        name: 'NICKZ',
        initial: 'N',
        // NICKZ PHOTO: coloca aqui o caminho para a foto, ex: 'photos/nickz.jpg'
        photo: 'assets/images/nickz.jpg',
        role: 'Artista',
        socials: [
            { platform: 'Instagram', handle: '@nickz.wav', url: 'https://instagram.com/nickz.wav', color: '#E1306C', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>` },
            { platform: 'Website', handle: 'nickzwav.github.io', url: 'https://nickzwav.github.io', color: '#69C9D0', icon: `📀` },
            { platform: 'YouTube', handle: 'NICKZ', url: 'https://www.youtube.com/@Nickz01', color: '#FF0000', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>` },
            { platform: 'Spotify', handle: 'NICKZ', url: 'https://open.spotify.com/artist/0cT8njfrOGGAFCqLR0Wh1f', color: '#1DB954', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>` },
        ]
    },
    shin: {
        name: 'SHIN',
        initial: 'S',
        // SHIN PHOTO: coloca aqui o caminho para a foto, ex: 'photos/shin.jpg'
        photo: 'assets/images/shin.jpg',
        role: 'Artista',
        socials: [
            { platform: 'Instagram', handle: '@shin.xvx', url: 'https://instagram.com/shin.xvx', color: '#E1306C', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>` },
            { platform: 'TikTok', handle: '@shinxvx', url: 'https://tiktok.com/@shinxvx', color: '#69C9D0', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>` },
            { platform: 'Spotify', handle: 'SHIN', url: 'https://open.spotify.com/artist/1dT0p6ylge5XnyXNdExqhH', color: '#1DB954', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>` },
        ]
    }
};

// ── PARTICLES ──
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.cssText = `
      left: ${Math.random() * 100}%;
      --dur: ${4 + Math.random() * 8}s;
      --delay: ${Math.random() * 6}s;
      --drift: ${(Math.random() - 0.5) * 100}px;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
    `;
        container.appendChild(p);
    }
}

// ── COUNTDOWN + STATE ──
function isReleased() {
    return new Date() >= RELEASE;
}

function updateCountdown() {
    const now = new Date();
    const diff = RELEASE - now;

    if (diff <= 0) {
        // Released!
        document.getElementById('countdown-section').style.display = 'none';
        document.getElementById('release-badge').style.display = 'none';
        document.getElementById('released-banner').classList.add('show');
        document.getElementById('platforms-label').textContent = 'Ouve agora';
        renderPlatforms(true);
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(seconds).padStart(2, '0');
}

function renderPlatforms(released) {
    const grid = document.getElementById('platforms-grid');
    grid.innerHTML = '';
    PLATFORMS.forEach(p => {
        const link = document.createElement('a');
        link.href = released ? LISTEN_LINKS[p.id] : PRESAVE_LINKS[p.id];
        link.target = '_blank';
        link.rel = 'noopener';
        link.className = 'platform-btn' + (released ? ' released' : '');
        link.innerHTML = `
      ${p.icon}
      <span class="platform-label">${p.name}</span>
      <span class="${released ? 'listen-tag' : 'presave-tag'}">${released ? '▶ Ouvir' : 'Pré-save'}</span>
    `;
        grid.appendChild(link);
    });
}

// ── POPUP ──
function openPopup(artistId) {
    const artist = ARTISTS[artistId];
    const avatarEl = document.getElementById('popup-avatar');
    // Show photo if available, fallback to initial
    avatarEl.innerHTML = `<img src="${artist.photo}" alt="${artist.name}"
    onerror="this.style.display='none';this.parentElement.textContent='${artist.initial}'"
    style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">`;
    document.getElementById('popup-name').textContent = artist.name;
    document.getElementById('popup-role').textContent = artist.role;

    const socialsEl = document.getElementById('popup-socials');
    socialsEl.innerHTML = '';
    artist.socials.forEach(s => {
        const a = document.createElement('a');
        a.href = s.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'social-link';
        a.innerHTML = `
      <span style="color:${s.color}">${s.icon}</span>
      <span>${s.platform}</span>
      <span class="social-handle">${s.handle}</span>
    `;
        socialsEl.appendChild(a);
    });

    document.getElementById('overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closePopup(force) {
    if (force === true || force.target === document.getElementById('overlay')) {
        document.getElementById('overlay').classList.remove('open');
        document.body.style.overflow = '';
    }
}

// ── INIT ──
createParticles();
renderPlatforms(isReleased());
updateCountdown();
if (!isReleased()) {
    setInterval(updateCountdown, 1000);
}