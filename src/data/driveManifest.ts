export interface DrivePhoto {
  id: string;
  alt: string;
  thumbSrc: string;
  src: string;
  width: number;
  height: number;
}

export interface WeddingCollection {
  id: string;
  folderName: string;
  displayTitle: string;
  subtitle: string;
  category: string;
  count: number;
  initialCoverIndex: number;
  photos: DrivePhoto[];
}

export interface DriveFilm {
  id: string;
  index: string;
  folderName: string;
  title: string;
  category: 'Wedding Films' | 'Pre-Wedding' | 'Engagement';
  duration?: string;
  poster: string;
  width: number;
  height: number;
}

export const DRIVE_STATS = {
  totalFolders: 11,
  totalPhotoFolders: 10,
  totalPhotos: 205,
  totalVideos: 11,
};

export const WEDDING_COLLECTIONS: WeddingCollection[] = [
  {
    "id": "wedding",
    "initialCoverIndex": 2,
    "folderName": "WEDDING",
    "displayTitle": "Wedding",
    "subtitle": "Sacred Muhurtham vows, garlands & heirloom gold",
    "category": "Weddings",
    "count": 26,
    "photos": [
      {
        "id": "wedding-01",
        "alt": "Wedding photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/wedding/01-01-sm.webp",
        "src": "/media/collections/wedding/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-02",
        "alt": "Wedding photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/wedding/02-02-sm.webp",
        "src": "/media/collections/wedding/02-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-03",
        "alt": "Wedding photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/wedding/03-03-sm.webp",
        "src": "/media/collections/wedding/03-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-04",
        "alt": "Wedding photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/wedding/04-04-sm.webp",
        "src": "/media/collections/wedding/04-04.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-05",
        "alt": "Wedding photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/wedding/05-05-1-sm.webp",
        "src": "/media/collections/wedding/05-05-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-06",
        "alt": "Wedding photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/wedding/06-05-sm.webp",
        "src": "/media/collections/wedding/06-05.webp",
        "width": 1134,
        "height": 1418
      },
      {
        "id": "wedding-07",
        "alt": "Wedding photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/wedding/07-06-sm.webp",
        "src": "/media/collections/wedding/07-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-08",
        "alt": "Wedding photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/wedding/08-07-sm.webp",
        "src": "/media/collections/wedding/08-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-09",
        "alt": "Wedding photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/wedding/09-08-sm.webp",
        "src": "/media/collections/wedding/09-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-10",
        "alt": "Wedding photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/wedding/10-09-sm.webp",
        "src": "/media/collections/wedding/10-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-11",
        "alt": "Wedding photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/wedding/11-10-sm.webp",
        "src": "/media/collections/wedding/11-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-12",
        "alt": "Wedding photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/wedding/12-11-sm.webp",
        "src": "/media/collections/wedding/12-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-13",
        "alt": "Wedding photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/wedding/13-12-sm.webp",
        "src": "/media/collections/wedding/13-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-14",
        "alt": "Wedding photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/wedding/14-13-sm.webp",
        "src": "/media/collections/wedding/14-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-15",
        "alt": "Wedding photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/wedding/15-14-sm.webp",
        "src": "/media/collections/wedding/15-14.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-16",
        "alt": "Wedding photography — Oxygen Films Coimbatore (16)",
        "thumbSrc": "/media/collections/wedding/16-15-sm.webp",
        "src": "/media/collections/wedding/16-15.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-17",
        "alt": "Wedding photography — Oxygen Films Coimbatore (17)",
        "thumbSrc": "/media/collections/wedding/17-16-sm.webp",
        "src": "/media/collections/wedding/17-16.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-18",
        "alt": "Wedding photography — Oxygen Films Coimbatore (18)",
        "thumbSrc": "/media/collections/wedding/18-17-sm.webp",
        "src": "/media/collections/wedding/18-17.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-19",
        "alt": "Wedding photography — Oxygen Films Coimbatore (19)",
        "thumbSrc": "/media/collections/wedding/19-18-sm.webp",
        "src": "/media/collections/wedding/19-18.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-20",
        "alt": "Wedding photography — Oxygen Films Coimbatore (20)",
        "thumbSrc": "/media/collections/wedding/20-19-sm.webp",
        "src": "/media/collections/wedding/20-19.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-21",
        "alt": "Wedding photography — Oxygen Films Coimbatore (21)",
        "thumbSrc": "/media/collections/wedding/21-20-sm.webp",
        "src": "/media/collections/wedding/21-20.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "wedding-22",
        "alt": "Wedding photography — Oxygen Films Coimbatore (22)",
        "thumbSrc": "/media/collections/wedding/22-21-sm.webp",
        "src": "/media/collections/wedding/22-21.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "wedding-23",
        "alt": "Wedding photography — Oxygen Films Coimbatore (23)",
        "thumbSrc": "/media/collections/wedding/23-22-sm.webp",
        "src": "/media/collections/wedding/23-22.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "wedding-24",
        "alt": "Wedding photography — Oxygen Films Coimbatore (24)",
        "thumbSrc": "/media/collections/wedding/24-23-sm.webp",
        "src": "/media/collections/wedding/24-23.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-25",
        "alt": "Wedding photography — Oxygen Films Coimbatore (25)",
        "thumbSrc": "/media/collections/wedding/25-24-sm.webp",
        "src": "/media/collections/wedding/25-24.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-26",
        "alt": "Wedding photography — Oxygen Films Coimbatore (26)",
        "thumbSrc": "/media/collections/wedding/26-25-sm.webp",
        "src": "/media/collections/wedding/26-25.webp",
        "width": 1080,
        "height": 1350
      }
    ]
  },
  {
    "id": "christian-wedding",
    "initialCoverIndex": 4,
    "folderName": "Christian Wedding",
    "displayTitle": "Christian Wedding",
    "subtitle": "Sanctuary blessings, white lace & cathedral light",
    "category": "Weddings",
    "count": 19,
    "photos": [
      {
        "id": "christian-wedding-01",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/christian-wedding/01-01-sm.webp",
        "src": "/media/collections/christian-wedding/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-02",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/christian-wedding/02-02-sm.webp",
        "src": "/media/collections/christian-wedding/02-02.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-03",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/christian-wedding/03-03-sm.webp",
        "src": "/media/collections/christian-wedding/03-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-04",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/christian-wedding/04-04-sm.webp",
        "src": "/media/collections/christian-wedding/04-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-05",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/christian-wedding/05-05-sm.webp",
        "src": "/media/collections/christian-wedding/05-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-06",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/christian-wedding/06-06-sm.webp",
        "src": "/media/collections/christian-wedding/06-06.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-07",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/christian-wedding/07-07-sm.webp",
        "src": "/media/collections/christian-wedding/07-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-08",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/christian-wedding/08-08-sm.webp",
        "src": "/media/collections/christian-wedding/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-09",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/christian-wedding/09-09-sm.webp",
        "src": "/media/collections/christian-wedding/09-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-10",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/christian-wedding/10-10-sm.webp",
        "src": "/media/collections/christian-wedding/10-10.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-11",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/christian-wedding/11-11-sm.webp",
        "src": "/media/collections/christian-wedding/11-11.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-12",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/christian-wedding/12-12-sm.webp",
        "src": "/media/collections/christian-wedding/12-12.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-13",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/christian-wedding/13-14-sm.webp",
        "src": "/media/collections/christian-wedding/13-14.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-14",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/christian-wedding/14-15-sm.webp",
        "src": "/media/collections/christian-wedding/14-15.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-15",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/christian-wedding/15-16-sm.webp",
        "src": "/media/collections/christian-wedding/15-16.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-16",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (16)",
        "thumbSrc": "/media/collections/christian-wedding/16-17-sm.webp",
        "src": "/media/collections/christian-wedding/16-17.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-17",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (17)",
        "thumbSrc": "/media/collections/christian-wedding/17-18-sm.webp",
        "src": "/media/collections/christian-wedding/17-18.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-18",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (18)",
        "thumbSrc": "/media/collections/christian-wedding/18-19-sm.webp",
        "src": "/media/collections/christian-wedding/18-19.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-19",
        "alt": "Christian Wedding photography — Oxygen Films Coimbatore (19)",
        "thumbSrc": "/media/collections/christian-wedding/19-20-sm.webp",
        "src": "/media/collections/christian-wedding/19-20.webp",
        "width": 1080,
        "height": 1350
      }
    ]
  },
  {
    "id": "engagement",
    "initialCoverIndex": 2,
    "folderName": "Engagement",
    "displayTitle": "Engagement",
    "subtitle": "Promises exchanged amidst family warmth & tradition",
    "category": "Celebrations",
    "count": 28,
    "photos": [
      {
        "id": "engagement-01",
        "alt": "Engagement photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/engagement/01-03-sm.webp",
        "src": "/media/collections/engagement/01-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-02",
        "alt": "Engagement photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/engagement/02-04-sm.webp",
        "src": "/media/collections/engagement/02-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-03",
        "alt": "Engagement photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/engagement/03-05-1-sm.webp",
        "src": "/media/collections/engagement/03-05-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-04",
        "alt": "Engagement photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/engagement/04-05-sm.webp",
        "src": "/media/collections/engagement/04-05.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-05",
        "alt": "Engagement photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/engagement/05-06-sm.webp",
        "src": "/media/collections/engagement/05-06.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-06",
        "alt": "Engagement photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/engagement/06-07-sm.webp",
        "src": "/media/collections/engagement/06-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-07",
        "alt": "Engagement photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/engagement/07-08-1-sm.webp",
        "src": "/media/collections/engagement/07-08-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-08",
        "alt": "Engagement photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/engagement/08-08-sm.webp",
        "src": "/media/collections/engagement/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-09",
        "alt": "Engagement photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/engagement/09-09-sm.webp",
        "src": "/media/collections/engagement/09-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-10",
        "alt": "Engagement photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/engagement/10-10-sm.webp",
        "src": "/media/collections/engagement/10-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-11",
        "alt": "Engagement photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/engagement/11-11-sm.webp",
        "src": "/media/collections/engagement/11-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-12",
        "alt": "Engagement photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/engagement/12-13-sm.webp",
        "src": "/media/collections/engagement/12-13.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-13",
        "alt": "Engagement photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/engagement/13-16-sm.webp",
        "src": "/media/collections/engagement/13-16.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-14",
        "alt": "Engagement photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/engagement/14-17-sm.webp",
        "src": "/media/collections/engagement/14-17.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-15",
        "alt": "Engagement photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/engagement/15-18-sm.webp",
        "src": "/media/collections/engagement/15-18.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-16",
        "alt": "Engagement photography — Oxygen Films Coimbatore (16)",
        "thumbSrc": "/media/collections/engagement/16-23-sm.webp",
        "src": "/media/collections/engagement/16-23.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-17",
        "alt": "Engagement photography — Oxygen Films Coimbatore (17)",
        "thumbSrc": "/media/collections/engagement/17-24-sm.webp",
        "src": "/media/collections/engagement/17-24.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-18",
        "alt": "Engagement photography — Oxygen Films Coimbatore (18)",
        "thumbSrc": "/media/collections/engagement/18-25-sm.webp",
        "src": "/media/collections/engagement/18-25.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-19",
        "alt": "Engagement photography — Oxygen Films Coimbatore (19)",
        "thumbSrc": "/media/collections/engagement/19-26-sm.webp",
        "src": "/media/collections/engagement/19-26.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-20",
        "alt": "Engagement photography — Oxygen Films Coimbatore (20)",
        "thumbSrc": "/media/collections/engagement/20-27-sm.webp",
        "src": "/media/collections/engagement/20-27.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-21",
        "alt": "Engagement photography — Oxygen Films Coimbatore (21)",
        "thumbSrc": "/media/collections/engagement/21-28-sm.webp",
        "src": "/media/collections/engagement/21-28.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-22",
        "alt": "Engagement photography — Oxygen Films Coimbatore (22)",
        "thumbSrc": "/media/collections/engagement/22-01-sm.webp",
        "src": "/media/collections/engagement/22-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-23",
        "alt": "Engagement photography — Oxygen Films Coimbatore (23)",
        "thumbSrc": "/media/collections/engagement/23-01-1-sm.webp",
        "src": "/media/collections/engagement/23-01-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-24",
        "alt": "Engagement photography — Oxygen Films Coimbatore (24)",
        "thumbSrc": "/media/collections/engagement/24-02-sm.webp",
        "src": "/media/collections/engagement/24-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-25",
        "alt": "Engagement photography — Oxygen Films Coimbatore (25)",
        "thumbSrc": "/media/collections/engagement/25-02-1-sm.webp",
        "src": "/media/collections/engagement/25-02-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-26",
        "alt": "Engagement photography — Oxygen Films Coimbatore (26)",
        "thumbSrc": "/media/collections/engagement/26-03-1-sm.webp",
        "src": "/media/collections/engagement/26-03-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-27",
        "alt": "Engagement photography — Oxygen Films Coimbatore (27)",
        "thumbSrc": "/media/collections/engagement/27-03-2-sm.webp",
        "src": "/media/collections/engagement/27-03-2.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-28",
        "alt": "Engagement photography — Oxygen Films Coimbatore (28)",
        "thumbSrc": "/media/collections/engagement/28-05-2-sm.webp",
        "src": "/media/collections/engagement/28-05-2.webp",
        "width": 1344,
        "height": 1680
      }
    ]
  },
  {
    "id": "pre-wedding",
    "initialCoverIndex": 2,
    "folderName": "PRE Wedding",
    "displayTitle": "Pre-Wedding",
    "subtitle": "Shorelines, misty estates & sunlit heritage walks",
    "category": "Couple Stories",
    "count": 33,
    "photos": [
      {
        "id": "pre-wedding-01",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/pre-wedding/01-002-sm.webp",
        "src": "/media/collections/pre-wedding/01-002.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-02",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/pre-wedding/02-01-sm.webp",
        "src": "/media/collections/pre-wedding/02-01.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-03",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/pre-wedding/03-02-sm.webp",
        "src": "/media/collections/pre-wedding/03-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-04",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/pre-wedding/04-03-sm.webp",
        "src": "/media/collections/pre-wedding/04-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-05",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/pre-wedding/05-04-sm.webp",
        "src": "/media/collections/pre-wedding/05-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-06",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/pre-wedding/06-04-sm.webp",
        "src": "/media/collections/pre-wedding/06-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-07",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/pre-wedding/07-05-sm.webp",
        "src": "/media/collections/pre-wedding/07-05.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-08",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/pre-wedding/08-06-sm.webp",
        "src": "/media/collections/pre-wedding/08-06.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-09",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/pre-wedding/09-07-sm.webp",
        "src": "/media/collections/pre-wedding/09-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-10",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/pre-wedding/10-08-sm.webp",
        "src": "/media/collections/pre-wedding/10-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-11",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/pre-wedding/11-09-sm.webp",
        "src": "/media/collections/pre-wedding/11-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-12",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/pre-wedding/12-10-sm.webp",
        "src": "/media/collections/pre-wedding/12-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-13",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/pre-wedding/13-11-sm.webp",
        "src": "/media/collections/pre-wedding/13-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-14",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/pre-wedding/14-12-sm.webp",
        "src": "/media/collections/pre-wedding/14-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-15",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/pre-wedding/15-13-sm.webp",
        "src": "/media/collections/pre-wedding/15-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-16",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (16)",
        "thumbSrc": "/media/collections/pre-wedding/16-14-sm.webp",
        "src": "/media/collections/pre-wedding/16-14.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-17",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (17)",
        "thumbSrc": "/media/collections/pre-wedding/17-15-sm.webp",
        "src": "/media/collections/pre-wedding/17-15.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-18",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (18)",
        "thumbSrc": "/media/collections/pre-wedding/18-16-sm.webp",
        "src": "/media/collections/pre-wedding/18-16.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-19",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (19)",
        "thumbSrc": "/media/collections/pre-wedding/19-17-sm.webp",
        "src": "/media/collections/pre-wedding/19-17.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-20",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (20)",
        "thumbSrc": "/media/collections/pre-wedding/20-18-sm.webp",
        "src": "/media/collections/pre-wedding/20-18.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-21",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (21)",
        "thumbSrc": "/media/collections/pre-wedding/21-19-sm.webp",
        "src": "/media/collections/pre-wedding/21-19.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-22",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (22)",
        "thumbSrc": "/media/collections/pre-wedding/22-20-sm.webp",
        "src": "/media/collections/pre-wedding/22-20.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-23",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (23)",
        "thumbSrc": "/media/collections/pre-wedding/23-21-sm.webp",
        "src": "/media/collections/pre-wedding/23-21.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-24",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (24)",
        "thumbSrc": "/media/collections/pre-wedding/24-22-sm.webp",
        "src": "/media/collections/pre-wedding/24-22.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-25",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (25)",
        "thumbSrc": "/media/collections/pre-wedding/25-23-sm.webp",
        "src": "/media/collections/pre-wedding/25-23.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-26",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (26)",
        "thumbSrc": "/media/collections/pre-wedding/26-24-sm.webp",
        "src": "/media/collections/pre-wedding/26-24.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-27",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (27)",
        "thumbSrc": "/media/collections/pre-wedding/27-25-sm.webp",
        "src": "/media/collections/pre-wedding/27-25.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-28",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (28)",
        "thumbSrc": "/media/collections/pre-wedding/28-26-sm.webp",
        "src": "/media/collections/pre-wedding/28-26.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-29",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (29)",
        "thumbSrc": "/media/collections/pre-wedding/29-27-sm.webp",
        "src": "/media/collections/pre-wedding/29-27.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-30",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (30)",
        "thumbSrc": "/media/collections/pre-wedding/30-28-sm.webp",
        "src": "/media/collections/pre-wedding/30-28.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "pre-wedding-31",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (31)",
        "thumbSrc": "/media/collections/pre-wedding/31-29-sm.webp",
        "src": "/media/collections/pre-wedding/31-29.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-32",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (32)",
        "thumbSrc": "/media/collections/pre-wedding/32-30-sm.webp",
        "src": "/media/collections/pre-wedding/32-30.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-33",
        "alt": "Pre-Wedding photography — Oxygen Films Coimbatore (33)",
        "thumbSrc": "/media/collections/pre-wedding/33-31-sm.webp",
        "src": "/media/collections/pre-wedding/33-31.webp",
        "width": 1344,
        "height": 1680
      }
    ]
  },
  {
    "id": "reception",
    "initialCoverIndex": 0,
    "folderName": "RECEPTION",
    "displayTitle": "Reception",
    "subtitle": "Twilight soirées, velvet evening light & celebration",
    "category": "Celebrations",
    "count": 21,
    "photos": [
      {
        "id": "reception-01",
        "alt": "Reception photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/reception/01-01-sm.webp",
        "src": "/media/collections/reception/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "reception-02",
        "alt": "Reception photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/reception/02-02-8-sm.webp",
        "src": "/media/collections/reception/02-02-8.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-03",
        "alt": "Reception photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/reception/03-02-sm.webp",
        "src": "/media/collections/reception/03-02.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-04",
        "alt": "Reception photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/reception/04-03-sm.webp",
        "src": "/media/collections/reception/04-03.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "reception-05",
        "alt": "Reception photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/reception/05-04-sm.webp",
        "src": "/media/collections/reception/05-04.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-06",
        "alt": "Reception photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/reception/06-05-sm.webp",
        "src": "/media/collections/reception/06-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-07",
        "alt": "Reception photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/reception/07-06-sm.webp",
        "src": "/media/collections/reception/07-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-08",
        "alt": "Reception photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/reception/08-07-sm.webp",
        "src": "/media/collections/reception/08-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "reception-09",
        "alt": "Reception photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/reception/09-08-sm.webp",
        "src": "/media/collections/reception/09-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "reception-10",
        "alt": "Reception photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/reception/10-09-sm.webp",
        "src": "/media/collections/reception/10-09.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-11",
        "alt": "Reception photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/reception/11-10-sm.webp",
        "src": "/media/collections/reception/11-10.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-12",
        "alt": "Reception photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/reception/12-11-sm.webp",
        "src": "/media/collections/reception/12-11.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-13",
        "alt": "Reception photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/reception/13-12-sm.webp",
        "src": "/media/collections/reception/13-12.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-14",
        "alt": "Reception photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/reception/14-13-sm.webp",
        "src": "/media/collections/reception/14-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-15",
        "alt": "Reception photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/reception/15-14-sm.webp",
        "src": "/media/collections/reception/15-14.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-16",
        "alt": "Reception photography — Oxygen Films Coimbatore (16)",
        "thumbSrc": "/media/collections/reception/16-15-sm.webp",
        "src": "/media/collections/reception/16-15.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-17",
        "alt": "Reception photography — Oxygen Films Coimbatore (17)",
        "thumbSrc": "/media/collections/reception/17-16-sm.webp",
        "src": "/media/collections/reception/17-16.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-18",
        "alt": "Reception photography — Oxygen Films Coimbatore (18)",
        "thumbSrc": "/media/collections/reception/18-17-sm.webp",
        "src": "/media/collections/reception/18-17.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-19",
        "alt": "Reception photography — Oxygen Films Coimbatore (19)",
        "thumbSrc": "/media/collections/reception/19-18-sm.webp",
        "src": "/media/collections/reception/19-18.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-20",
        "alt": "Reception photography — Oxygen Films Coimbatore (20)",
        "thumbSrc": "/media/collections/reception/20-19-sm.webp",
        "src": "/media/collections/reception/20-19.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-21",
        "alt": "Reception photography — Oxygen Films Coimbatore (21)",
        "thumbSrc": "/media/collections/reception/21-20-sm.webp",
        "src": "/media/collections/reception/21-20.webp",
        "width": 1080,
        "height": 1350
      }
    ]
  },
  {
    "id": "moments",
    "initialCoverIndex": 1,
    "folderName": "MOMENTS",
    "displayTitle": "Moments",
    "subtitle": "Unscripted tears, laughter & fleeting glances",
    "category": "Editorial",
    "count": 15,
    "photos": [
      {
        "id": "moments-01",
        "alt": "Moments photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/moments/01-01-sm.webp",
        "src": "/media/collections/moments/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-02",
        "alt": "Moments photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/moments/02-02-sm.webp",
        "src": "/media/collections/moments/02-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-03",
        "alt": "Moments photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/moments/03-03-sm.webp",
        "src": "/media/collections/moments/03-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-04",
        "alt": "Moments photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/moments/04-04-sm.webp",
        "src": "/media/collections/moments/04-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-05",
        "alt": "Moments photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/moments/05-05-4-sm.webp",
        "src": "/media/collections/moments/05-05-4.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-06",
        "alt": "Moments photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/moments/06-05-sm.webp",
        "src": "/media/collections/moments/06-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-07",
        "alt": "Moments photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/moments/07-06-sm.webp",
        "src": "/media/collections/moments/07-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-08",
        "alt": "Moments photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/moments/08-07-sm.webp",
        "src": "/media/collections/moments/08-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-09",
        "alt": "Moments photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/moments/09-08-sm.webp",
        "src": "/media/collections/moments/09-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-10",
        "alt": "Moments photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/moments/10-09-sm.webp",
        "src": "/media/collections/moments/10-09.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "moments-11",
        "alt": "Moments photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/moments/11-10-sm.webp",
        "src": "/media/collections/moments/11-10.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "moments-12",
        "alt": "Moments photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/moments/12-11-sm.webp",
        "src": "/media/collections/moments/12-11.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "moments-13",
        "alt": "Moments photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/moments/13-12-sm.webp",
        "src": "/media/collections/moments/13-12.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-14",
        "alt": "Moments photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/moments/14-13-sm.webp",
        "src": "/media/collections/moments/14-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-15",
        "alt": "Moments photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/moments/15-14-sm.webp",
        "src": "/media/collections/moments/15-14.webp",
        "width": 1120,
        "height": 1680
      }
    ]
  },
  {
    "id": "baby-shower",
    "initialCoverIndex": 0,
    "folderName": "Baby Shower",
    "displayTitle": "Baby Shower",
    "subtitle": "Quiet anticipation & family blessings",
    "category": "Family & Milestones",
    "count": 17,
    "photos": [
      {
        "id": "baby-shower-01",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/baby-shower/01-01-sm.webp",
        "src": "/media/collections/baby-shower/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-02",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/baby-shower/02-02-sm.webp",
        "src": "/media/collections/baby-shower/02-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-03",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/baby-shower/03-03-sm.webp",
        "src": "/media/collections/baby-shower/03-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-04",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/baby-shower/04-03-sm.webp",
        "src": "/media/collections/baby-shower/04-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-05",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/baby-shower/05-04-sm.webp",
        "src": "/media/collections/baby-shower/05-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-06",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/baby-shower/06-05-sm.webp",
        "src": "/media/collections/baby-shower/06-05.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-07",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/baby-shower/07-06-sm.webp",
        "src": "/media/collections/baby-shower/07-06.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-08",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/baby-shower/08-07-5-sm.webp",
        "src": "/media/collections/baby-shower/08-07-5.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "baby-shower-09",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/baby-shower/09-08-sm.webp",
        "src": "/media/collections/baby-shower/09-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-10",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/baby-shower/10-09-sm.webp",
        "src": "/media/collections/baby-shower/10-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-11",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/baby-shower/11-10-sm.webp",
        "src": "/media/collections/baby-shower/11-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-12",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/baby-shower/12-11-sm.webp",
        "src": "/media/collections/baby-shower/12-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-13",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/baby-shower/13-12-sm.webp",
        "src": "/media/collections/baby-shower/13-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-14",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/baby-shower/14-13-sm.webp",
        "src": "/media/collections/baby-shower/14-13.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-15",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/baby-shower/15-14-sm.webp",
        "src": "/media/collections/baby-shower/15-14.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-16",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (16)",
        "thumbSrc": "/media/collections/baby-shower/16-15-sm.webp",
        "src": "/media/collections/baby-shower/16-15.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "baby-shower-17",
        "alt": "Baby Shower photography — Oxygen Films Coimbatore (17)",
        "thumbSrc": "/media/collections/baby-shower/17-16-sm.webp",
        "src": "/media/collections/baby-shower/17-16.webp",
        "width": 1120,
        "height": 1680
      }
    ]
  },
  {
    "id": "family-portraits",
    "initialCoverIndex": 0,
    "folderName": "Family Portraits",
    "displayTitle": "Family Portraits",
    "subtitle": "Generations held together in unhurried light",
    "category": "Family & Milestones",
    "count": 13,
    "photos": [
      {
        "id": "family-portraits-01",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/family-portraits/01-01-2-sm.webp",
        "src": "/media/collections/family-portraits/01-01-2.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-02",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/family-portraits/02-02-2-sm.webp",
        "src": "/media/collections/family-portraits/02-02-2.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-03",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/family-portraits/03-03-sm.webp",
        "src": "/media/collections/family-portraits/03-03.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-04",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/family-portraits/04-04-3-sm.webp",
        "src": "/media/collections/family-portraits/04-04-3.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-05",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/family-portraits/05-05-sm.webp",
        "src": "/media/collections/family-portraits/05-05.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-06",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/family-portraits/06-06-sm.webp",
        "src": "/media/collections/family-portraits/06-06.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-07",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/family-portraits/07-07-sm.webp",
        "src": "/media/collections/family-portraits/07-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-08",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/family-portraits/08-08-sm.webp",
        "src": "/media/collections/family-portraits/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-09",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/family-portraits/09-09-sm.webp",
        "src": "/media/collections/family-portraits/09-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-10",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/family-portraits/10-10-sm.webp",
        "src": "/media/collections/family-portraits/10-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-11",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/family-portraits/11-11-sm.webp",
        "src": "/media/collections/family-portraits/11-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-12",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/family-portraits/12-12-sm.webp",
        "src": "/media/collections/family-portraits/12-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-13",
        "alt": "Family Portraits photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/family-portraits/13-13-sm.webp",
        "src": "/media/collections/family-portraits/13-13.webp",
        "width": 1344,
        "height": 1680
      }
    ]
  },
  {
    "id": "brand-potraits",
    "initialCoverIndex": 0,
    "folderName": "BRAND Potraits",
    "displayTitle": "Brand Portraits",
    "subtitle": "Editorial portraiture & fashion studio studies",
    "category": "Portraits & Fashion",
    "count": 22,
    "photos": [
      {
        "id": "brand-potraits-01",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/brand-potraits/01-01-sm.webp",
        "src": "/media/collections/brand-potraits/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-02",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/brand-potraits/02-02-sm.webp",
        "src": "/media/collections/brand-potraits/02-02.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-03",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/brand-potraits/03-03-sm.webp",
        "src": "/media/collections/brand-potraits/03-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-04",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/brand-potraits/04-04-sm.webp",
        "src": "/media/collections/brand-potraits/04-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-05",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/brand-potraits/05-05-sm.webp",
        "src": "/media/collections/brand-potraits/05-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "brand-potraits-06",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/brand-potraits/06-06-sm.webp",
        "src": "/media/collections/brand-potraits/06-06.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-07",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/brand-potraits/07-07-sm.webp",
        "src": "/media/collections/brand-potraits/07-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "brand-potraits-08",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/brand-potraits/08-08-sm.webp",
        "src": "/media/collections/brand-potraits/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-09",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/brand-potraits/09-09-sm.webp",
        "src": "/media/collections/brand-potraits/09-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-10",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/brand-potraits/10-10-sm.webp",
        "src": "/media/collections/brand-potraits/10-10.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-11",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/brand-potraits/11-11-sm.webp",
        "src": "/media/collections/brand-potraits/11-11.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-12",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (12)",
        "thumbSrc": "/media/collections/brand-potraits/12-12-sm.webp",
        "src": "/media/collections/brand-potraits/12-12.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "brand-potraits-13",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (13)",
        "thumbSrc": "/media/collections/brand-potraits/13-13-sm.webp",
        "src": "/media/collections/brand-potraits/13-13.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "brand-potraits-14",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (14)",
        "thumbSrc": "/media/collections/brand-potraits/14-14-sm.webp",
        "src": "/media/collections/brand-potraits/14-14.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-15",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (15)",
        "thumbSrc": "/media/collections/brand-potraits/15-15-sm.webp",
        "src": "/media/collections/brand-potraits/15-15.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-16",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (16)",
        "thumbSrc": "/media/collections/brand-potraits/16-16-sm.webp",
        "src": "/media/collections/brand-potraits/16-16.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-17",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (17)",
        "thumbSrc": "/media/collections/brand-potraits/17-17-sm.webp",
        "src": "/media/collections/brand-potraits/17-17.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-18",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (18)",
        "thumbSrc": "/media/collections/brand-potraits/18-18-sm.webp",
        "src": "/media/collections/brand-potraits/18-18.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-19",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (19)",
        "thumbSrc": "/media/collections/brand-potraits/19-19-sm.webp",
        "src": "/media/collections/brand-potraits/19-19.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-20",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (20)",
        "thumbSrc": "/media/collections/brand-potraits/20-20-sm.webp",
        "src": "/media/collections/brand-potraits/20-20.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "brand-potraits-21",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (21)",
        "thumbSrc": "/media/collections/brand-potraits/21-21-sm.webp",
        "src": "/media/collections/brand-potraits/21-21.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-22",
        "alt": "Brand Portraits photography — Oxygen Films Coimbatore (22)",
        "thumbSrc": "/media/collections/brand-potraits/22-22-sm.webp",
        "src": "/media/collections/brand-potraits/22-22.webp",
        "width": 1120,
        "height": 1680
      }
    ]
  },
  {
    "id": "home-page",
    "initialCoverIndex": 2,
    "folderName": "HOME PAGE",
    "displayTitle": "Signature Horizons",
    "subtitle": "Widescreen hero compositions from the studio archive",
    "category": "Editorial",
    "count": 11,
    "photos": [
      {
        "id": "home-page-01",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (1)",
        "thumbSrc": "/media/collections/home-page/01-01-sm.webp",
        "src": "/media/collections/home-page/01-01.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-02",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (2)",
        "thumbSrc": "/media/collections/home-page/02-02-sm.webp",
        "src": "/media/collections/home-page/02-02.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-03",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (3)",
        "thumbSrc": "/media/collections/home-page/03-03-sm.webp",
        "src": "/media/collections/home-page/03-03.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-04",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (4)",
        "thumbSrc": "/media/collections/home-page/04-04-sm.webp",
        "src": "/media/collections/home-page/04-04.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-05",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (5)",
        "thumbSrc": "/media/collections/home-page/05-05-sm.webp",
        "src": "/media/collections/home-page/05-05.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-06",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (6)",
        "thumbSrc": "/media/collections/home-page/06-05-sm.webp",
        "src": "/media/collections/home-page/06-05.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-07",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (7)",
        "thumbSrc": "/media/collections/home-page/07-06-sm.webp",
        "src": "/media/collections/home-page/07-06.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-08",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (8)",
        "thumbSrc": "/media/collections/home-page/08-07-sm.webp",
        "src": "/media/collections/home-page/08-07.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-09",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (9)",
        "thumbSrc": "/media/collections/home-page/09-08-sm.webp",
        "src": "/media/collections/home-page/09-08.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-10",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (10)",
        "thumbSrc": "/media/collections/home-page/10-09-sm.webp",
        "src": "/media/collections/home-page/10-09.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-11",
        "alt": "Signature Horizons photography — Oxygen Films Coimbatore (11)",
        "thumbSrc": "/media/collections/home-page/11-10-sm.webp",
        "src": "/media/collections/home-page/11-10.webp",
        "width": 2200,
        "height": 1467
      }
    ]
  }
];

export const DRIVE_FILMS: DriveFilm[] = [
  {
    "id": "film-01",
    "index": "01",
    "folderName": "VIDEOS",
    "title": "Kiran & Pavithraa Engagement Film",
    "category": "Engagement",
    "poster": "/media/video-posters/01-kiran-pavithraa-engagement-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "3:25"
  },
  {
    "id": "film-02",
    "index": "02",
    "folderName": "VIDEOS",
    "title": "Kishore & Mekha Wedding Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/02-kishore-mekha-wedding-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "3:18"
  },
  {
    "id": "film-03",
    "index": "03",
    "folderName": "VIDEOS",
    "title": "Manoj & Priya",
    "category": "Wedding Films",
    "poster": "/media/video-posters/03-manoj-priya.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "0:37"
  },
  {
    "id": "film-04",
    "index": "04",
    "folderName": "VIDEOS",
    "title": "MS Pre Wedding",
    "category": "Pre-Wedding",
    "poster": "/media/video-posters/04-ms-pre-wedding-01.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "0:44"
  },
  {
    "id": "film-05",
    "index": "05",
    "folderName": "VIDEOS",
    "title": "Nithesh & Harish Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/05-nithesh-harish-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "0:49"
  },
  {
    "id": "film-06",
    "index": "06",
    "folderName": "VIDEOS",
    "title": "Nithesh & Haritha Wedding Story",
    "category": "Wedding Films",
    "poster": "/media/video-posters/06-nithesh-haritha-wedding-story.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "2:50"
  },
  {
    "id": "film-07",
    "index": "07",
    "folderName": "VIDEOS",
    "title": "Pavi & Santhosh PreWedding",
    "category": "Pre-Wedding",
    "poster": "/media/video-posters/07-pavi-santhosh-prewedding-01.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "0:52"
  },
  {
    "id": "film-08",
    "index": "08",
    "folderName": "VIDEOS",
    "title": "Pooja & Sai Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/08-pooja-sai-film-01.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "0:48"
  },
  {
    "id": "film-09",
    "index": "09",
    "folderName": "VIDEOS",
    "title": "Sakthi & Akshay PreWedding Film",
    "category": "Pre-Wedding",
    "poster": "/media/video-posters/09-sakthi-akshay-prewedding-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "0:52"
  },
  {
    "id": "film-10",
    "index": "10",
    "folderName": "VIDEOS",
    "title": "Thomas & Sandra Wedding Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/10-thomas-sandra-wedding-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "3:31"
  },
  {
    "id": "film-11",
    "index": "11",
    "folderName": "VIDEOS",
    "title": "WEDDING Bus Story",
    "category": "Wedding Films",
    "poster": "/media/video-posters/11-wedding-bus-story.webp?v=3",
    "width": 1920,
    "height": 1080,
    "duration": "0:49"
  }
];
