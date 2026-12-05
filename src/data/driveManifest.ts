export interface DrivePhoto {
  id: string;
  driveId: string;
  fileName: string;
  alt: string;
  thumbSrc: string;
  src: string;
  width: number;
  height: number;
}

export interface WeddingCollection {
  id: string;
  driveFolderId: string;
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
  driveId: string;
  folderName: string;
  fileName: string;
  title: string;
  category: 'Wedding Films' | 'Pre-Wedding' | 'Engagement';
  poster: string;
  width: number;
  height: number;
  streamUrl: string;
  embedUrl: string;
  driveViewUrl: string;
}

export const DRIVE_STATS = {
  rootFolderId: '1g1qt1BBngVB4kMh7pIvc64oo6CZgGMv1',
  totalFolders: 11,
  totalPhotoFolders: 10,
  totalPhotos: 198,
  totalVideos: 11,
};

export const WEDDING_COLLECTIONS: WeddingCollection[] = [
  {
    "id": "wedding",
    "initialCoverIndex": 2,
    "driveFolderId": "1KSvL9NgtMPYzR7Y8Q4fc41UnrNcNniwv",
    "folderName": "WEDDING",
    "displayTitle": "Wedding",
    "subtitle": "Sacred Muhurtham vows, garlands & heirloom gold",
    "category": "Weddings",
    "count": 26,
    "photos": [
      {
        "id": "wedding-01",
        "driveId": "1Y8Tk62tYHDKCQnwm8A8xVcLwtlv0SqDa",
        "fileName": "01.jpeg",
        "alt": "OXYGEN Wedding \u2014 01",
        "thumbSrc": "/media/collections/wedding/01-01-sm.webp",
        "src": "/media/collections/wedding/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-02",
        "driveId": "1oRn4Gq8Nb8-77kOgtf-nGInfJ9-D1-H8",
        "fileName": "02.jpg",
        "alt": "OXYGEN Wedding \u2014 02",
        "thumbSrc": "/media/collections/wedding/02-02-sm.webp",
        "src": "/media/collections/wedding/02-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-03",
        "driveId": "1sZPc6CxqNeUv6ZewwZFZIl--rMK0mq7T",
        "fileName": "03.jpg",
        "alt": "OXYGEN Wedding \u2014 03",
        "thumbSrc": "/media/collections/wedding/03-03-sm.webp",
        "src": "/media/collections/wedding/03-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-04",
        "driveId": "1w2ymsNUJM7-dVpySq0muIPLP0wUCkpfB",
        "fileName": "04.jpg",
        "alt": "OXYGEN Wedding \u2014 04",
        "thumbSrc": "/media/collections/wedding/04-04-sm.webp",
        "src": "/media/collections/wedding/04-04.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-05",
        "driveId": "1xj1H937IaVzyWr0HyBdKc6Ohm6d9Hx0E",
        "fileName": "05 (1).jpg",
        "alt": "OXYGEN Wedding \u2014 05 (1)",
        "thumbSrc": "/media/collections/wedding/05-05-1-sm.webp",
        "src": "/media/collections/wedding/05-05-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-06",
        "driveId": "1tFqyS75CjW--c78wsLq7eSPyqrwFt6Yj",
        "fileName": "05.jpg",
        "alt": "OXYGEN Wedding \u2014 05",
        "thumbSrc": "/media/collections/wedding/06-05-sm.webp",
        "src": "/media/collections/wedding/06-05.webp",
        "width": 1134,
        "height": 1418
      },
      {
        "id": "wedding-07",
        "driveId": "1idZp9zViqDK1d6GBCvabCiO2ob_oM1zo",
        "fileName": "06.jpg",
        "alt": "OXYGEN Wedding \u2014 06",
        "thumbSrc": "/media/collections/wedding/07-06-sm.webp",
        "src": "/media/collections/wedding/07-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-08",
        "driveId": "1uxvU0ugVh7QZOadgAdtd_xu8cRooBfWn",
        "fileName": "07.jpg",
        "alt": "OXYGEN Wedding \u2014 07",
        "thumbSrc": "/media/collections/wedding/08-07-sm.webp",
        "src": "/media/collections/wedding/08-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-09",
        "driveId": "1d85vyzQkVBG5srkec2gRS6VdU6NUFNS1",
        "fileName": "08.jpg",
        "alt": "OXYGEN Wedding \u2014 08",
        "thumbSrc": "/media/collections/wedding/09-08-sm.webp",
        "src": "/media/collections/wedding/09-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-10",
        "driveId": "1jWb6p0oxOls1yIkMDQDvqEqbhXMwiROV",
        "fileName": "09.jpg",
        "alt": "OXYGEN Wedding \u2014 09",
        "thumbSrc": "/media/collections/wedding/10-09-sm.webp",
        "src": "/media/collections/wedding/10-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-11",
        "driveId": "1e-UZ836xHRz0-LfZ2ZWTF_bclDHVxGFf",
        "fileName": "10.jpg",
        "alt": "OXYGEN Wedding \u2014 10",
        "thumbSrc": "/media/collections/wedding/11-10-sm.webp",
        "src": "/media/collections/wedding/11-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-12",
        "driveId": "1eSrQ8VbEOoaW2rvSlGJ1xkH0pxo8jVGi",
        "fileName": "11.jpg",
        "alt": "OXYGEN Wedding \u2014 11",
        "thumbSrc": "/media/collections/wedding/12-11-sm.webp",
        "src": "/media/collections/wedding/12-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-13",
        "driveId": "1KirJV3-AO9uZR2J4kCANqMVFLFChmEO6",
        "fileName": "12.jpg",
        "alt": "OXYGEN Wedding \u2014 12",
        "thumbSrc": "/media/collections/wedding/13-12-sm.webp",
        "src": "/media/collections/wedding/13-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-14",
        "driveId": "15MWCTfMPjmCr0F5L7FIFRiYE4hXq9W-4",
        "fileName": "13.jpg",
        "alt": "OXYGEN Wedding \u2014 13",
        "thumbSrc": "/media/collections/wedding/14-13-sm.webp",
        "src": "/media/collections/wedding/14-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-15",
        "driveId": "1GWrS18zrAyap_4WyAg9jcijhIZntp8wd",
        "fileName": "14.jpg",
        "alt": "OXYGEN Wedding \u2014 14",
        "thumbSrc": "/media/collections/wedding/15-14-sm.webp",
        "src": "/media/collections/wedding/15-14.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-16",
        "driveId": "1BKriX42788eELdU7jm-P9sU0AG3SeDj-",
        "fileName": "15.jpg",
        "alt": "OXYGEN Wedding \u2014 15",
        "thumbSrc": "/media/collections/wedding/16-15-sm.webp",
        "src": "/media/collections/wedding/16-15.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-17",
        "driveId": "1HCbVxmSvcZl19ZnrWR8D2GVD2OWBiDCv",
        "fileName": "16.jpg",
        "alt": "OXYGEN Wedding \u2014 16",
        "thumbSrc": "/media/collections/wedding/17-16-sm.webp",
        "src": "/media/collections/wedding/17-16.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-18",
        "driveId": "1IylRLm1MYMa8306oM1qo9c2ykGR8IWOB",
        "fileName": "17.jpg",
        "alt": "OXYGEN Wedding \u2014 17",
        "thumbSrc": "/media/collections/wedding/18-17-sm.webp",
        "src": "/media/collections/wedding/18-17.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "wedding-19",
        "driveId": "1l44-vqPre6uQPR_GOWbZX4VAqeF3JUXT",
        "fileName": "18.jpg",
        "alt": "OXYGEN Wedding \u2014 18",
        "thumbSrc": "/media/collections/wedding/19-18-sm.webp",
        "src": "/media/collections/wedding/19-18.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-20",
        "driveId": "1tvEPiDdvSlmuN5VzKfhDbJNqEqBtCaLD",
        "fileName": "19.jpg",
        "alt": "OXYGEN Wedding \u2014 19",
        "thumbSrc": "/media/collections/wedding/20-19-sm.webp",
        "src": "/media/collections/wedding/20-19.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-21",
        "driveId": "1k2xbInuMzrTbOte-1-3ZY6HypH4VZ90U",
        "fileName": "20.jpg",
        "alt": "OXYGEN Wedding \u2014 20",
        "thumbSrc": "/media/collections/wedding/21-20-sm.webp",
        "src": "/media/collections/wedding/21-20.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "wedding-22",
        "driveId": "1hfAZAFv5Ko1T1N9Yg-yJwsmM1WOE2Nth",
        "fileName": "21.jpg",
        "alt": "OXYGEN Wedding \u2014 21",
        "thumbSrc": "/media/collections/wedding/22-21-sm.webp",
        "src": "/media/collections/wedding/22-21.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "wedding-23",
        "driveId": "1PJzCiq_PFX_5XqYO81irj7eBfJpXaqpb",
        "fileName": "22.jpg",
        "alt": "OXYGEN Wedding \u2014 22",
        "thumbSrc": "/media/collections/wedding/23-22-sm.webp",
        "src": "/media/collections/wedding/23-22.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "wedding-24",
        "driveId": "12gL6XA9dfAx46sVByVp_Z-v7XoTj6b5t",
        "fileName": "23.jpg",
        "alt": "OXYGEN Wedding \u2014 23",
        "thumbSrc": "/media/collections/wedding/24-23-sm.webp",
        "src": "/media/collections/wedding/24-23.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-25",
        "driveId": "13skcEIkT5yfhY7n1Rg9-TjSXYQ2iVity",
        "fileName": "24.jpg",
        "alt": "OXYGEN Wedding \u2014 24",
        "thumbSrc": "/media/collections/wedding/25-24-sm.webp",
        "src": "/media/collections/wedding/25-24.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "wedding-26",
        "driveId": "1ugijc05dEDqFOeuIDyacLPZEGFOiZP8m",
        "fileName": "25.jpg",
        "alt": "OXYGEN Wedding \u2014 25",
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
    "driveFolderId": "1AXGyT9Nl_5-Q-I4WZiOvGJmMRgDK0HyO",
    "folderName": "Christian Wedding",
    "displayTitle": "Christian Wedding",
    "subtitle": "Sanctuary blessings, white lace & cathedral light",
    "category": "Weddings",
    "count": 19,
    "photos": [
      {
        "id": "christian-wedding-01",
        "driveId": "1qYf3jB9LSoZ6F_uitejSUhoSYkCypGYR",
        "fileName": "01.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 01",
        "thumbSrc": "/media/collections/christian-wedding/01-01-sm.webp",
        "src": "/media/collections/christian-wedding/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-02",
        "driveId": "1Z6LxXCJAZ73FYCsXNH0eFfllNOqrtcPM",
        "fileName": "02.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 02",
        "thumbSrc": "/media/collections/christian-wedding/02-02-sm.webp",
        "src": "/media/collections/christian-wedding/02-02.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-03",
        "driveId": "1eHWjFPzD_-0wa3-QZZRWTlhFp_xMqRF_",
        "fileName": "03.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 03",
        "thumbSrc": "/media/collections/christian-wedding/03-03-sm.webp",
        "src": "/media/collections/christian-wedding/03-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-04",
        "driveId": "1qMkk5yELupeHM6IZK3bh46hm_W-S0bEr",
        "fileName": "04.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 04",
        "thumbSrc": "/media/collections/christian-wedding/04-04-sm.webp",
        "src": "/media/collections/christian-wedding/04-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-05",
        "driveId": "1b6Gh2jseWM-9IJplrejJiXiWUqWZgvk3",
        "fileName": "05.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 05",
        "thumbSrc": "/media/collections/christian-wedding/05-05-sm.webp",
        "src": "/media/collections/christian-wedding/05-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-06",
        "driveId": "1nPiebklR9e5UUhcojd_eN6SBMdXAAaDS",
        "fileName": "06.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 06",
        "thumbSrc": "/media/collections/christian-wedding/06-06-sm.webp",
        "src": "/media/collections/christian-wedding/06-06.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-07",
        "driveId": "1DSMS-2zLTrJIw7ZPxSpi4aDmiFuXb_ol",
        "fileName": "07.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 07",
        "thumbSrc": "/media/collections/christian-wedding/07-07-sm.webp",
        "src": "/media/collections/christian-wedding/07-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-08",
        "driveId": "11TwgxkWXQuuOp39y13Zv47UbXPDBf-bd",
        "fileName": "08.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 08",
        "thumbSrc": "/media/collections/christian-wedding/08-08-sm.webp",
        "src": "/media/collections/christian-wedding/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-09",
        "driveId": "1xXee0pS-FHbe--WZgdIRU_rFNYJaDRBg",
        "fileName": "09.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 09",
        "thumbSrc": "/media/collections/christian-wedding/09-09-sm.webp",
        "src": "/media/collections/christian-wedding/09-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-10",
        "driveId": "1wX6VfgxiMrbpa2qYzE_9RBEP1xXIFq2Z",
        "fileName": "10.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 10",
        "thumbSrc": "/media/collections/christian-wedding/10-10-sm.webp",
        "src": "/media/collections/christian-wedding/10-10.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-11",
        "driveId": "1Ww5jQ_quHfoJmXU2QvgbD1tvclm8-Vjj",
        "fileName": "11.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 11",
        "thumbSrc": "/media/collections/christian-wedding/11-11-sm.webp",
        "src": "/media/collections/christian-wedding/11-11.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-12",
        "driveId": "1kk4y5oSGSu7QfqQbtZmO0KsgmHHYLNym",
        "fileName": "12.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 12",
        "thumbSrc": "/media/collections/christian-wedding/12-12-sm.webp",
        "src": "/media/collections/christian-wedding/12-12.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-13",
        "driveId": "10drtJ_O__qf5Nhj5z3VsyQ5hpBTiYAal",
        "fileName": "14.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 14",
        "thumbSrc": "/media/collections/christian-wedding/13-14-sm.webp",
        "src": "/media/collections/christian-wedding/13-14.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-14",
        "driveId": "1gReq7Q-8EJioQJg78KfM7VXl3IVx9ncC",
        "fileName": "15.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 15",
        "thumbSrc": "/media/collections/christian-wedding/14-15-sm.webp",
        "src": "/media/collections/christian-wedding/14-15.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-15",
        "driveId": "1UnfO6U4ZRrho2Od_Q3cl6OgpJRokTumv",
        "fileName": "16.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 16",
        "thumbSrc": "/media/collections/christian-wedding/15-16-sm.webp",
        "src": "/media/collections/christian-wedding/15-16.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-16",
        "driveId": "1hAnu8J7H5S351qaZAAh0AAzJkAN_FnfA",
        "fileName": "17.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 17",
        "thumbSrc": "/media/collections/christian-wedding/16-17-sm.webp",
        "src": "/media/collections/christian-wedding/16-17.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-17",
        "driveId": "1koMRve8-vOsEmnQ6191k7S5pAfqfoG41",
        "fileName": "18.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 18",
        "thumbSrc": "/media/collections/christian-wedding/17-18-sm.webp",
        "src": "/media/collections/christian-wedding/17-18.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "christian-wedding-18",
        "driveId": "1YMW5UYxDr7Tf4olKW2UB8jgGl_35oRgJ",
        "fileName": "19.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 19",
        "thumbSrc": "/media/collections/christian-wedding/18-19-sm.webp",
        "src": "/media/collections/christian-wedding/18-19.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "christian-wedding-19",
        "driveId": "1kgogQ7ce33fXmVeIbaSEO82g1DOR8I_N",
        "fileName": "20.jpg",
        "alt": "OXYGEN Christian Wedding \u2014 20",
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
    "driveFolderId": "1l6Hn2EAKPtA0djD82praIP8qnjuzxCrj",
    "folderName": "Engagement",
    "displayTitle": "Engagement",
    "subtitle": "Promises exchanged amidst family warmth & tradition",
    "category": "Celebrations",
    "count": 21,
    "photos": [
      {
        "id": "engagement-01",
        "driveId": "1TOACLISOf12rfwT72R_Mz0l9fk48cDSM",
        "fileName": "03.jpg",
        "alt": "OXYGEN Engagement \u2014 03",
        "thumbSrc": "/media/collections/engagement/01-03-sm.webp",
        "src": "/media/collections/engagement/01-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-02",
        "driveId": "1T9Upd0pLWNc2zWTJf8vy1mi62cdQxxVN",
        "fileName": "04.jpg",
        "alt": "OXYGEN Engagement \u2014 04",
        "thumbSrc": "/media/collections/engagement/02-04-sm.webp",
        "src": "/media/collections/engagement/02-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-03",
        "driveId": "1LAT2nK2w-GnEwNWh3MdgsTH7wHt2otM0",
        "fileName": "05 (1).jpg",
        "alt": "OXYGEN Engagement \u2014 05 (1)",
        "thumbSrc": "/media/collections/engagement/03-05-1-sm.webp",
        "src": "/media/collections/engagement/03-05-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-04",
        "driveId": "1w5y0NYdwGS_hB4-Ho7vdJC6nB5H-BM-V",
        "fileName": "05.jpg",
        "alt": "OXYGEN Engagement \u2014 05",
        "thumbSrc": "/media/collections/engagement/04-05-sm.webp",
        "src": "/media/collections/engagement/04-05.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-05",
        "driveId": "1ZdTYgnDBehlTd3EcqvmuJuCkuUXxT2zj",
        "fileName": "06.jpg",
        "alt": "OXYGEN Engagement \u2014 06",
        "thumbSrc": "/media/collections/engagement/05-06-sm.webp",
        "src": "/media/collections/engagement/05-06.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-06",
        "driveId": "1JX7fIEgRwrxAXhTLlIk-fl_5BrKo_3Lg",
        "fileName": "07.jpg",
        "alt": "OXYGEN Engagement \u2014 07",
        "thumbSrc": "/media/collections/engagement/06-07-sm.webp",
        "src": "/media/collections/engagement/06-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-07",
        "driveId": "1Dt-I6xEzA8CGwQbX-ByHcE-py5BfgU5S",
        "fileName": "08 (1).jpg",
        "alt": "OXYGEN Engagement \u2014 08 (1)",
        "thumbSrc": "/media/collections/engagement/07-08-1-sm.webp",
        "src": "/media/collections/engagement/07-08-1.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-08",
        "driveId": "1F8LLpXrxJlu8n9WvTb-BztHxoBOGTCLu",
        "fileName": "08.jpg",
        "alt": "OXYGEN Engagement \u2014 08",
        "thumbSrc": "/media/collections/engagement/08-08-sm.webp",
        "src": "/media/collections/engagement/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-09",
        "driveId": "12HcfTl21Wny9nZk_QV3cf9o8Ksk07B0O",
        "fileName": "09.jpg",
        "alt": "OXYGEN Engagement \u2014 09",
        "thumbSrc": "/media/collections/engagement/09-09-sm.webp",
        "src": "/media/collections/engagement/09-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-10",
        "driveId": "1pmJcyEUiMRYgoaUp90qYJbp8tzUmb7Bp",
        "fileName": "10.jpg",
        "alt": "OXYGEN Engagement \u2014 10",
        "thumbSrc": "/media/collections/engagement/10-10-sm.webp",
        "src": "/media/collections/engagement/10-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-11",
        "driveId": "1kvyWhYsIh2bXhbE9Kku3oK0WvvSpkajR",
        "fileName": "11.jpg",
        "alt": "OXYGEN Engagement \u2014 11",
        "thumbSrc": "/media/collections/engagement/11-11-sm.webp",
        "src": "/media/collections/engagement/11-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-12",
        "driveId": "1aqDZQbumrsEmZ1Ekfa7YiGIMqZ-hjlBY",
        "fileName": "13.jpg",
        "alt": "OXYGEN Engagement \u2014 13",
        "thumbSrc": "/media/collections/engagement/12-13-sm.webp",
        "src": "/media/collections/engagement/12-13.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-13",
        "driveId": "1jT9WoaftKiJmPtPooFC10QO7vx-M4Q_B",
        "fileName": "16.jpg",
        "alt": "OXYGEN Engagement \u2014 16",
        "thumbSrc": "/media/collections/engagement/13-16-sm.webp",
        "src": "/media/collections/engagement/13-16.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-14",
        "driveId": "1wnyK21gGeG9wN-qsPsGErLwiquptuwNz",
        "fileName": "17.jpg",
        "alt": "OXYGEN Engagement \u2014 17",
        "thumbSrc": "/media/collections/engagement/14-17-sm.webp",
        "src": "/media/collections/engagement/14-17.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-15",
        "driveId": "1ne4g_-hJM6zLQdKZHOl8kVXeIK0KH6oV",
        "fileName": "18.jpg",
        "alt": "OXYGEN Engagement \u2014 18",
        "thumbSrc": "/media/collections/engagement/15-18-sm.webp",
        "src": "/media/collections/engagement/15-18.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-16",
        "driveId": "1ocz7QaM1dj-SXs2Z07FTij26WshhLivp",
        "fileName": "23.jpg",
        "alt": "OXYGEN Engagement \u2014 23",
        "thumbSrc": "/media/collections/engagement/16-23-sm.webp",
        "src": "/media/collections/engagement/16-23.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-17",
        "driveId": "1Q3AmTbTTc30Bens8f9pMq5yKT8SC7Stm",
        "fileName": "24.jpg",
        "alt": "OXYGEN Engagement \u2014 24",
        "thumbSrc": "/media/collections/engagement/17-24-sm.webp",
        "src": "/media/collections/engagement/17-24.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-18",
        "driveId": "1H5HlToO4VWvusdTbKXERoqKoOipRh1uY",
        "fileName": "25.jpg",
        "alt": "OXYGEN Engagement \u2014 25",
        "thumbSrc": "/media/collections/engagement/18-25-sm.webp",
        "src": "/media/collections/engagement/18-25.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-19",
        "driveId": "1_AH7muzEyu4X-4-180RRjcL6IDOsgz_m",
        "fileName": "26.jpg",
        "alt": "OXYGEN Engagement \u2014 26",
        "thumbSrc": "/media/collections/engagement/19-26-sm.webp",
        "src": "/media/collections/engagement/19-26.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-20",
        "driveId": "1zHG646iefIU_8VpM8yOBVdIGIPHM8nzL",
        "fileName": "27.jpg",
        "alt": "OXYGEN Engagement \u2014 27",
        "thumbSrc": "/media/collections/engagement/20-27-sm.webp",
        "src": "/media/collections/engagement/20-27.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "engagement-21",
        "driveId": "1E1efQ9Iy1k_MRtHln0B1JsOooWanhHej",
        "fileName": "28.jpg",
        "alt": "OXYGEN Engagement \u2014 28",
        "thumbSrc": "/media/collections/engagement/21-28-sm.webp",
        "src": "/media/collections/engagement/21-28.webp",
        "width": 1344,
        "height": 1680
      }
    ]
  },
  {
    "id": "pre-wedding",
    "initialCoverIndex": 2,
    "driveFolderId": "1C2aj0qTLKH0TMEC3whYsgo75oAG_oTj9",
    "folderName": "PRE Wedding",
    "displayTitle": "Pre-Wedding",
    "subtitle": "Shorelines, misty estates & sunlit heritage walks",
    "category": "Couple Stories",
    "count": 33,
    "photos": [
      {
        "id": "pre-wedding-01",
        "driveId": "1rGmSSuMCqlmE2lm4U7CfgkcGBYFX2En9",
        "fileName": "002.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 002",
        "thumbSrc": "/media/collections/pre-wedding/01-002-sm.webp",
        "src": "/media/collections/pre-wedding/01-002.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-02",
        "driveId": "1-guxLqQtU-xAcgpp1iWCgKTpq9RwfZfV",
        "fileName": "01.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 01",
        "thumbSrc": "/media/collections/pre-wedding/02-01-sm.webp",
        "src": "/media/collections/pre-wedding/02-01.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-03",
        "driveId": "1o0zuTF_FlnUyLSXFCw1Rfu0jVdgL1v08",
        "fileName": "02.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 02",
        "thumbSrc": "/media/collections/pre-wedding/03-02-sm.webp",
        "src": "/media/collections/pre-wedding/03-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-04",
        "driveId": "1oCwl8JUmdGsFQX-0q511ae5L87Z5HPuB",
        "fileName": "03.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 03",
        "thumbSrc": "/media/collections/pre-wedding/04-03-sm.webp",
        "src": "/media/collections/pre-wedding/04-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-05",
        "driveId": "1yBfZmN-XKphbPB69WntDswkjEk__Bhdh",
        "fileName": "04.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 04",
        "thumbSrc": "/media/collections/pre-wedding/05-04-sm.webp",
        "src": "/media/collections/pre-wedding/05-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-06",
        "driveId": "1eA_NtSPN__ov4cvtlr6Pg5xVlPqGD7Ff",
        "fileName": "04.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 04",
        "thumbSrc": "/media/collections/pre-wedding/06-04-sm.webp",
        "src": "/media/collections/pre-wedding/06-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-07",
        "driveId": "1jye4HUzq09HfxDYbEy0YAx3iPUdW6qhi",
        "fileName": "05.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 05",
        "thumbSrc": "/media/collections/pre-wedding/07-05-sm.webp",
        "src": "/media/collections/pre-wedding/07-05.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-08",
        "driveId": "17WChpyjiKkvczPGaQHMHjqZX6ATV9xYG",
        "fileName": "06.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 06",
        "thumbSrc": "/media/collections/pre-wedding/08-06-sm.webp",
        "src": "/media/collections/pre-wedding/08-06.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-09",
        "driveId": "1QQb4xOLFYUzHsEHKl-_4F4e0gHaucM8m",
        "fileName": "07.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 07",
        "thumbSrc": "/media/collections/pre-wedding/09-07-sm.webp",
        "src": "/media/collections/pre-wedding/09-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-10",
        "driveId": "1yzcRMSfXKpSOJ438s33eFSCT1EZ2gn1A",
        "fileName": "08.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 08",
        "thumbSrc": "/media/collections/pre-wedding/10-08-sm.webp",
        "src": "/media/collections/pre-wedding/10-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-11",
        "driveId": "1zTPnOXTyE7bqoHW1Rh2b-YWyhIegsRah",
        "fileName": "09.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 09",
        "thumbSrc": "/media/collections/pre-wedding/11-09-sm.webp",
        "src": "/media/collections/pre-wedding/11-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-12",
        "driveId": "1vRYFw7o-rY4ZUWoL0qVyTtnwf1I07NUc",
        "fileName": "10.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 10",
        "thumbSrc": "/media/collections/pre-wedding/12-10-sm.webp",
        "src": "/media/collections/pre-wedding/12-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-13",
        "driveId": "1gHvw4HKmlVXCedJxhhDjBcQfi1tfhTcM",
        "fileName": "11.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 11",
        "thumbSrc": "/media/collections/pre-wedding/13-11-sm.webp",
        "src": "/media/collections/pre-wedding/13-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-14",
        "driveId": "10fT1z6COEDcI_70uqmFU2L_SceyrrgHv",
        "fileName": "12.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 12",
        "thumbSrc": "/media/collections/pre-wedding/14-12-sm.webp",
        "src": "/media/collections/pre-wedding/14-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-15",
        "driveId": "1dy1dJCgVHoBuTqs6p52_eK0-pEmbloXl",
        "fileName": "13.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 13",
        "thumbSrc": "/media/collections/pre-wedding/15-13-sm.webp",
        "src": "/media/collections/pre-wedding/15-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-16",
        "driveId": "1Cs4-CTMOMC_WAfNUidtpfJ_6xpXvGpwh",
        "fileName": "14.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 14",
        "thumbSrc": "/media/collections/pre-wedding/16-14-sm.webp",
        "src": "/media/collections/pre-wedding/16-14.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-17",
        "driveId": "13E6THXOae81WKwkO8xGGbjrJSS-ZuKqy",
        "fileName": "15.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 15",
        "thumbSrc": "/media/collections/pre-wedding/17-15-sm.webp",
        "src": "/media/collections/pre-wedding/17-15.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-18",
        "driveId": "1P1gClFLqwLMpQX7B8uPpX7EqCZRDXDUt",
        "fileName": "16.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 16",
        "thumbSrc": "/media/collections/pre-wedding/18-16-sm.webp",
        "src": "/media/collections/pre-wedding/18-16.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-19",
        "driveId": "1ckSPdWcDj16HTwoAJpbw4Btbmlm1F8AM",
        "fileName": "17.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 17",
        "thumbSrc": "/media/collections/pre-wedding/19-17-sm.webp",
        "src": "/media/collections/pre-wedding/19-17.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-20",
        "driveId": "12Pr5Vx_CfYkLmQFNsM4gAgownvOkiGZ9",
        "fileName": "18.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 18",
        "thumbSrc": "/media/collections/pre-wedding/20-18-sm.webp",
        "src": "/media/collections/pre-wedding/20-18.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-21",
        "driveId": "1LD7hzt09nmocUy7Ndm14bUrL8kXenUAW",
        "fileName": "19.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 19",
        "thumbSrc": "/media/collections/pre-wedding/21-19-sm.webp",
        "src": "/media/collections/pre-wedding/21-19.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-22",
        "driveId": "1IATxLawfEiLLYg_wEq-MshpwuTn4SKMb",
        "fileName": "20.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 20",
        "thumbSrc": "/media/collections/pre-wedding/22-20-sm.webp",
        "src": "/media/collections/pre-wedding/22-20.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-23",
        "driveId": "1k22FTPnmnVY8myOuEdb8z5yzrJlg9oMz",
        "fileName": "21.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 21",
        "thumbSrc": "/media/collections/pre-wedding/23-21-sm.webp",
        "src": "/media/collections/pre-wedding/23-21.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-24",
        "driveId": "1K7eIYbP8KLEfgC2N2ppuciSU-uhqU0zZ",
        "fileName": "22.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 22",
        "thumbSrc": "/media/collections/pre-wedding/24-22-sm.webp",
        "src": "/media/collections/pre-wedding/24-22.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-25",
        "driveId": "1lVb2xRflWVFFKT1loWeXsfUHRggdxI2f",
        "fileName": "23.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 23",
        "thumbSrc": "/media/collections/pre-wedding/25-23-sm.webp",
        "src": "/media/collections/pre-wedding/25-23.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-26",
        "driveId": "1PMmPJlb1cG6qfPaSYeffUoaafsf1vyzG",
        "fileName": "24.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 24",
        "thumbSrc": "/media/collections/pre-wedding/26-24-sm.webp",
        "src": "/media/collections/pre-wedding/26-24.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-27",
        "driveId": "1fhslAOmiWeUn8NDTYHiVskqwn6OMleyh",
        "fileName": "25.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 25",
        "thumbSrc": "/media/collections/pre-wedding/27-25-sm.webp",
        "src": "/media/collections/pre-wedding/27-25.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-28",
        "driveId": "1fPGnCV9Wi5hIn7Q0O2DqyPFLz0fr6NTj",
        "fileName": "26.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 26",
        "thumbSrc": "/media/collections/pre-wedding/28-26-sm.webp",
        "src": "/media/collections/pre-wedding/28-26.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "pre-wedding-29",
        "driveId": "1MJjX-PHERD4kggkKnZZV5MEs5Kdrj--i",
        "fileName": "27.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 27",
        "thumbSrc": "/media/collections/pre-wedding/29-27-sm.webp",
        "src": "/media/collections/pre-wedding/29-27.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "pre-wedding-30",
        "driveId": "14ZJyxdNCvDSvRWNiQnO4Au-khrL3HW55",
        "fileName": "28.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 28",
        "thumbSrc": "/media/collections/pre-wedding/30-28-sm.webp",
        "src": "/media/collections/pre-wedding/30-28.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "pre-wedding-31",
        "driveId": "10IYs4sP4yw6oe5SZPy9vFhOHBmUQb_CV",
        "fileName": "29.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 29",
        "thumbSrc": "/media/collections/pre-wedding/31-29-sm.webp",
        "src": "/media/collections/pre-wedding/31-29.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-32",
        "driveId": "1coBbZw4g-nfGZVVBYTCtHVS_AGM-dZUP",
        "fileName": "30.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 30",
        "thumbSrc": "/media/collections/pre-wedding/32-30-sm.webp",
        "src": "/media/collections/pre-wedding/32-30.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "pre-wedding-33",
        "driveId": "1vgafgN5oxcey5uXeMJTjTgtIEaiegM9D",
        "fileName": "31.jpg",
        "alt": "OXYGEN Pre-Wedding \u2014 31",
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
    "driveFolderId": "1t5mvdmDiUlr2rrlCkNBZN8J4jEQowMFG",
    "folderName": "RECEPTION",
    "displayTitle": "Reception",
    "subtitle": "Twilight soir\u00e9es, velvet evening light & celebration",
    "category": "Celebrations",
    "count": 21,
    "photos": [
      {
        "id": "reception-01",
        "driveId": "14T8Ed2UhR7REfo8qXgLlLZLmAi1FEQfy",
        "fileName": "01.jpg",
        "alt": "OXYGEN Reception \u2014 01",
        "thumbSrc": "/media/collections/reception/01-01-sm.webp",
        "src": "/media/collections/reception/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "reception-02",
        "driveId": "1Dee8ywF45tEK7QC7Tlo1yXe7NZPWqHYD",
        "fileName": "02 (8).jpg",
        "alt": "OXYGEN Reception \u2014 02 (8)",
        "thumbSrc": "/media/collections/reception/02-02-8-sm.webp",
        "src": "/media/collections/reception/02-02-8.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-03",
        "driveId": "1W7xT1R5RtuQbCj0mkW-wh3cbc99mSQxj",
        "fileName": "02.jpg",
        "alt": "OXYGEN Reception \u2014 02",
        "thumbSrc": "/media/collections/reception/03-02-sm.webp",
        "src": "/media/collections/reception/03-02.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-04",
        "driveId": "1jQ5FRkRKcNyv9Uf81cAVkpVP5lkA5zZT",
        "fileName": "03.jpg",
        "alt": "OXYGEN Reception \u2014 03",
        "thumbSrc": "/media/collections/reception/04-03-sm.webp",
        "src": "/media/collections/reception/04-03.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "reception-05",
        "driveId": "15b3ZZpB6VnTrZ4YLtu_tbkBlDD7nlmbO",
        "fileName": "04.jpg",
        "alt": "OXYGEN Reception \u2014 04",
        "thumbSrc": "/media/collections/reception/05-04-sm.webp",
        "src": "/media/collections/reception/05-04.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-06",
        "driveId": "1nMBCVIHsFXUtzTc7Hd3CPe__S8OYZQDV",
        "fileName": "05.jpg",
        "alt": "OXYGEN Reception \u2014 05",
        "thumbSrc": "/media/collections/reception/06-05-sm.webp",
        "src": "/media/collections/reception/06-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-07",
        "driveId": "1Uwquh4rbmTzDm_QOfNWfhN6rb2unUjrJ",
        "fileName": "06.jpg",
        "alt": "OXYGEN Reception \u2014 06",
        "thumbSrc": "/media/collections/reception/07-06-sm.webp",
        "src": "/media/collections/reception/07-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-08",
        "driveId": "1FaZEIhD6tlCuV3CAhtOc7M06fDI0oSHP",
        "fileName": "07.jpg",
        "alt": "OXYGEN Reception \u2014 07",
        "thumbSrc": "/media/collections/reception/08-07-sm.webp",
        "src": "/media/collections/reception/08-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "reception-09",
        "driveId": "1f4Big94oIcX1YeEoxiUNpt0BwgnYmFo7",
        "fileName": "08.jpg",
        "alt": "OXYGEN Reception \u2014 08",
        "thumbSrc": "/media/collections/reception/09-08-sm.webp",
        "src": "/media/collections/reception/09-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "reception-10",
        "driveId": "1aHqLKDuUukl1OJnd5RUS-HXjntlsIwYQ",
        "fileName": "09.jpg",
        "alt": "OXYGEN Reception \u2014 09",
        "thumbSrc": "/media/collections/reception/10-09-sm.webp",
        "src": "/media/collections/reception/10-09.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-11",
        "driveId": "1flOyLw9L1s64w_54cNkmEMHA374pByd9",
        "fileName": "10.jpg",
        "alt": "OXYGEN Reception \u2014 10",
        "thumbSrc": "/media/collections/reception/11-10-sm.webp",
        "src": "/media/collections/reception/11-10.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-12",
        "driveId": "1D6VT_sZyKTJQeYpA-vLH3tfuOI1bdvMH",
        "fileName": "11.jpg",
        "alt": "OXYGEN Reception \u2014 11",
        "thumbSrc": "/media/collections/reception/12-11-sm.webp",
        "src": "/media/collections/reception/12-11.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-13",
        "driveId": "1t2BMaOHVSnt6ivQlDGdr1A5lorRKnZTO",
        "fileName": "12.jpg",
        "alt": "OXYGEN Reception \u2014 12",
        "thumbSrc": "/media/collections/reception/13-12-sm.webp",
        "src": "/media/collections/reception/13-12.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-14",
        "driveId": "1e4DhSQetWP7ka4WXsnuS00RMzkDFn2wP",
        "fileName": "13.jpg",
        "alt": "OXYGEN Reception \u2014 13",
        "thumbSrc": "/media/collections/reception/14-13-sm.webp",
        "src": "/media/collections/reception/14-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-15",
        "driveId": "1U2ZVMgNNQQKsI8zxobQaguXJURM2YwxW",
        "fileName": "14.jpg",
        "alt": "OXYGEN Reception \u2014 14",
        "thumbSrc": "/media/collections/reception/15-14-sm.webp",
        "src": "/media/collections/reception/15-14.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-16",
        "driveId": "1RaRDPcRAHwqKCrRUK9LF51v3dKIWRMvl",
        "fileName": "15.jpg",
        "alt": "OXYGEN Reception \u2014 15",
        "thumbSrc": "/media/collections/reception/16-15-sm.webp",
        "src": "/media/collections/reception/16-15.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "reception-17",
        "driveId": "1WD8rOUWx5atth4zbaYQzQYKSKBd7Vv1u",
        "fileName": "16.jpg",
        "alt": "OXYGEN Reception \u2014 16",
        "thumbSrc": "/media/collections/reception/17-16-sm.webp",
        "src": "/media/collections/reception/17-16.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-18",
        "driveId": "1hPOMm-FopXLcLaK53iaUuqQJ66Jblb5h",
        "fileName": "17.jpg",
        "alt": "OXYGEN Reception \u2014 17",
        "thumbSrc": "/media/collections/reception/18-17-sm.webp",
        "src": "/media/collections/reception/18-17.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-19",
        "driveId": "1SvNuec1UAczpvKMOMSDiBcpAKf9zKWe-",
        "fileName": "18.jpg",
        "alt": "OXYGEN Reception \u2014 18",
        "thumbSrc": "/media/collections/reception/19-18-sm.webp",
        "src": "/media/collections/reception/19-18.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-20",
        "driveId": "1JaSYTxqHqXArTINsPw5M2l5IVJRE_q_Y",
        "fileName": "19.jpg",
        "alt": "OXYGEN Reception \u2014 19",
        "thumbSrc": "/media/collections/reception/20-19-sm.webp",
        "src": "/media/collections/reception/20-19.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "reception-21",
        "driveId": "1FPJMkniDBdDbg0c2uFcFYXhhlIKyd3Cq",
        "fileName": "20.jpg",
        "alt": "OXYGEN Reception \u2014 20",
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
    "driveFolderId": "1r-0tdBrzBUpVZjx48NPhkd6PQipb2W-0",
    "folderName": "MOMENTS",
    "displayTitle": "Moments",
    "subtitle": "Unscripted tears, laughter & fleeting glances",
    "category": "Editorial",
    "count": 15,
    "photos": [
      {
        "id": "moments-01",
        "driveId": "1qpR_ga-4Tvrxr8aUVhnfTlO8ZGSFCOXo",
        "fileName": "01.jpg",
        "alt": "OXYGEN Moments \u2014 01",
        "thumbSrc": "/media/collections/moments/01-01-sm.webp",
        "src": "/media/collections/moments/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-02",
        "driveId": "1VU4rJVe93dfxa4tJ-LOseliAMt3hz3fE",
        "fileName": "02.jpg",
        "alt": "OXYGEN Moments \u2014 02",
        "thumbSrc": "/media/collections/moments/02-02-sm.webp",
        "src": "/media/collections/moments/02-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-03",
        "driveId": "1utubDC_FHtWN4SrSQ6INkS3ibD3beo00",
        "fileName": "03.jpg",
        "alt": "OXYGEN Moments \u2014 03",
        "thumbSrc": "/media/collections/moments/03-03-sm.webp",
        "src": "/media/collections/moments/03-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-04",
        "driveId": "1f2BUIZMNsGLlL5PeH7j7tK65hbE5wQPw",
        "fileName": "04.jpg",
        "alt": "OXYGEN Moments \u2014 04",
        "thumbSrc": "/media/collections/moments/04-04-sm.webp",
        "src": "/media/collections/moments/04-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "moments-05",
        "driveId": "14H1oT_nBfAZGbVRHeA5bz6hfKL8SJuYa",
        "fileName": "05 (4).jpg",
        "alt": "OXYGEN Moments \u2014 05 (4)",
        "thumbSrc": "/media/collections/moments/05-05-4-sm.webp",
        "src": "/media/collections/moments/05-05-4.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-06",
        "driveId": "1VrkgdHPeHPEPthvR_TS1ibxTKMj6zSTe",
        "fileName": "05.jpg",
        "alt": "OXYGEN Moments \u2014 05",
        "thumbSrc": "/media/collections/moments/06-05-sm.webp",
        "src": "/media/collections/moments/06-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-07",
        "driveId": "1BUd-dg2cl2PKZa-mgpm9a4hPPcqyVmJ6",
        "fileName": "06.jpg",
        "alt": "OXYGEN Moments \u2014 06",
        "thumbSrc": "/media/collections/moments/07-06-sm.webp",
        "src": "/media/collections/moments/07-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-08",
        "driveId": "1arW6QOknS2znjERYcqGjAA_tFw3UJW8n",
        "fileName": "07.jpg",
        "alt": "OXYGEN Moments \u2014 07",
        "thumbSrc": "/media/collections/moments/08-07-sm.webp",
        "src": "/media/collections/moments/08-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-09",
        "driveId": "1H3R8XU65XaHCp8gfJw7xritYgZEkit1t",
        "fileName": "08.jpg",
        "alt": "OXYGEN Moments \u2014 08",
        "thumbSrc": "/media/collections/moments/09-08-sm.webp",
        "src": "/media/collections/moments/09-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-10",
        "driveId": "1Pkd34Go69fLxzo2PCtGeh5Yl8EpIPIN1",
        "fileName": "09.jpg",
        "alt": "OXYGEN Moments \u2014 09",
        "thumbSrc": "/media/collections/moments/10-09-sm.webp",
        "src": "/media/collections/moments/10-09.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "moments-11",
        "driveId": "1lgGMfjOTKsAJxISsy68en4IPN0C0LVbw",
        "fileName": "10.jpg",
        "alt": "OXYGEN Moments \u2014 10",
        "thumbSrc": "/media/collections/moments/11-10-sm.webp",
        "src": "/media/collections/moments/11-10.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "moments-12",
        "driveId": "10Lw1rqPcgiSRQhlU1OLttQNoz8pr__b3",
        "fileName": "11.jpg",
        "alt": "OXYGEN Moments \u2014 11",
        "thumbSrc": "/media/collections/moments/12-11-sm.webp",
        "src": "/media/collections/moments/12-11.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "moments-13",
        "driveId": "1NJ4YlaR7eHgTDkVyNAV59shVrX8DWJmr",
        "fileName": "12.jpg",
        "alt": "OXYGEN Moments \u2014 12",
        "thumbSrc": "/media/collections/moments/13-12-sm.webp",
        "src": "/media/collections/moments/13-12.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-14",
        "driveId": "1VFwTQDVi3Ls5cAho7JAWCUG0YuifPK0T",
        "fileName": "13.jpg",
        "alt": "OXYGEN Moments \u2014 13",
        "thumbSrc": "/media/collections/moments/14-13-sm.webp",
        "src": "/media/collections/moments/14-13.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "moments-15",
        "driveId": "1NBMFR654UcFvKsJoRnDQia880JH64-yv",
        "fileName": "14.jpg",
        "alt": "OXYGEN Moments \u2014 14",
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
    "driveFolderId": "1iRCLbwqC-olXkGrjjCRtx_3CGwVOK-gC",
    "folderName": "Baby Shower",
    "displayTitle": "Baby Shower",
    "subtitle": "Quiet anticipation & family blessings",
    "category": "Family & Milestones",
    "count": 17,
    "photos": [
      {
        "id": "baby-shower-01",
        "driveId": "12MVb9WjpcdEUzDFroaMVtSATRaAI9mT-",
        "fileName": "01.jpg",
        "alt": "OXYGEN Baby Shower \u2014 01",
        "thumbSrc": "/media/collections/baby-shower/01-01-sm.webp",
        "src": "/media/collections/baby-shower/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-02",
        "driveId": "1bypVgnqhM1T5GWiPnd_Ghmro2uaa6hG7",
        "fileName": "02.jpg",
        "alt": "OXYGEN Baby Shower \u2014 02",
        "thumbSrc": "/media/collections/baby-shower/02-02-sm.webp",
        "src": "/media/collections/baby-shower/02-02.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-03",
        "driveId": "1K4kFssPxI8LtDM21LnGMjr3R790LKRMM",
        "fileName": "03.jpeg",
        "alt": "OXYGEN Baby Shower \u2014 03",
        "thumbSrc": "/media/collections/baby-shower/03-03-sm.webp",
        "src": "/media/collections/baby-shower/03-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-04",
        "driveId": "1AbnQ18cYoNYTvWePBM0M13a1m83g2gSm",
        "fileName": "03.jpg",
        "alt": "OXYGEN Baby Shower \u2014 03",
        "thumbSrc": "/media/collections/baby-shower/04-03-sm.webp",
        "src": "/media/collections/baby-shower/04-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-05",
        "driveId": "1UPOssNjfaAUpsIv5mHp99xg8Rz1-qCW9",
        "fileName": "04.jpeg",
        "alt": "OXYGEN Baby Shower \u2014 04",
        "thumbSrc": "/media/collections/baby-shower/05-04-sm.webp",
        "src": "/media/collections/baby-shower/05-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-06",
        "driveId": "1qqHYPAA_xTfg0D2ftIgyaNO6zXKKfWkm",
        "fileName": "05.jpeg",
        "alt": "OXYGEN Baby Shower \u2014 05",
        "thumbSrc": "/media/collections/baby-shower/06-05-sm.webp",
        "src": "/media/collections/baby-shower/06-05.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-07",
        "driveId": "15g-XzQUP8Bcq6LNWtstwJe1gazvAf2L6",
        "fileName": "06.jpg",
        "alt": "OXYGEN Baby Shower \u2014 06",
        "thumbSrc": "/media/collections/baby-shower/07-06-sm.webp",
        "src": "/media/collections/baby-shower/07-06.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-08",
        "driveId": "1s4ERPEwhBAjs-3sw12qlo1RXYq2X8OdO",
        "fileName": "07 (5).jpg",
        "alt": "OXYGEN Baby Shower \u2014 07 (5)",
        "thumbSrc": "/media/collections/baby-shower/08-07-5-sm.webp",
        "src": "/media/collections/baby-shower/08-07-5.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "baby-shower-09",
        "driveId": "1GKKaOBorfv4c51qDvbsE6QZ0stElq6He",
        "fileName": "08.jpeg",
        "alt": "OXYGEN Baby Shower \u2014 08",
        "thumbSrc": "/media/collections/baby-shower/09-08-sm.webp",
        "src": "/media/collections/baby-shower/09-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-10",
        "driveId": "1_Qyh99HIVvLELYi0sjBtHBwSWEKvi0_F",
        "fileName": "09.jpg",
        "alt": "OXYGEN Baby Shower \u2014 09",
        "thumbSrc": "/media/collections/baby-shower/10-09-sm.webp",
        "src": "/media/collections/baby-shower/10-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-11",
        "driveId": "1rhrR7WO5Kp_yVzr28E6QCtPnZumDoWxh",
        "fileName": "10.jpg",
        "alt": "OXYGEN Baby Shower \u2014 10",
        "thumbSrc": "/media/collections/baby-shower/11-10-sm.webp",
        "src": "/media/collections/baby-shower/11-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-12",
        "driveId": "1xHuXHU_zpeq3CAIwUI0Am9izBVIADMIL",
        "fileName": "11.jpg",
        "alt": "OXYGEN Baby Shower \u2014 11",
        "thumbSrc": "/media/collections/baby-shower/12-11-sm.webp",
        "src": "/media/collections/baby-shower/12-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-13",
        "driveId": "1ExwnAy_qJ_9zRzwQdrdfMqbutwNojM1N",
        "fileName": "12.jpg",
        "alt": "OXYGEN Baby Shower \u2014 12",
        "thumbSrc": "/media/collections/baby-shower/13-12-sm.webp",
        "src": "/media/collections/baby-shower/13-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-14",
        "driveId": "1DHfDfnTJGtp7ReJ3aREjvuInwtlgi2SF",
        "fileName": "13.jpg",
        "alt": "OXYGEN Baby Shower \u2014 13",
        "thumbSrc": "/media/collections/baby-shower/14-13-sm.webp",
        "src": "/media/collections/baby-shower/14-13.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-15",
        "driveId": "1ZGqdbyx8LqtI2AdkgxYxSysjQ3gZ5mR3",
        "fileName": "14.jpg",
        "alt": "OXYGEN Baby Shower \u2014 14",
        "thumbSrc": "/media/collections/baby-shower/15-14-sm.webp",
        "src": "/media/collections/baby-shower/15-14.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "baby-shower-16",
        "driveId": "1OJtJXFYMIMJPBC75ipJnmTn3ck_VuATS",
        "fileName": "15.jpg",
        "alt": "OXYGEN Baby Shower \u2014 15",
        "thumbSrc": "/media/collections/baby-shower/16-15-sm.webp",
        "src": "/media/collections/baby-shower/16-15.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "baby-shower-17",
        "driveId": "1rEfIhQq8-FHPuWjFFCdDes3zWD2hwSEU",
        "fileName": "16.jpg",
        "alt": "OXYGEN Baby Shower \u2014 16",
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
    "driveFolderId": "1OzQxd2jGCgZtWzmbeTWfunbYvkiiEbXv",
    "folderName": "Family Portraits",
    "displayTitle": "Family Portraits",
    "subtitle": "Generations held together in unhurried light",
    "category": "Family & Milestones",
    "count": 13,
    "photos": [
      {
        "id": "family-portraits-01",
        "driveId": "1kDzk4UaTmZRWd8RBpc-oi-jzSw2hAQsr",
        "fileName": "01 (2).jpg",
        "alt": "OXYGEN Family Portraits \u2014 01 (2)",
        "thumbSrc": "/media/collections/family-portraits/01-01-2-sm.webp",
        "src": "/media/collections/family-portraits/01-01-2.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-02",
        "driveId": "1NBxhih50Eib1aZ2eUO4U1EUCCkmsnC5O",
        "fileName": "02 (2).jpg",
        "alt": "OXYGEN Family Portraits \u2014 02 (2)",
        "thumbSrc": "/media/collections/family-portraits/02-02-2-sm.webp",
        "src": "/media/collections/family-portraits/02-02-2.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-03",
        "driveId": "1S6hnqmRhEIN-1IYRx7qAjxdhhCL_WuJo",
        "fileName": "03.jpg",
        "alt": "OXYGEN Family Portraits \u2014 03",
        "thumbSrc": "/media/collections/family-portraits/03-03-sm.webp",
        "src": "/media/collections/family-portraits/03-03.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-04",
        "driveId": "1iMs0KWNTQGcPgSPg-bttBHDRi19PC-jm",
        "fileName": "04 (3).jpg",
        "alt": "OXYGEN Family Portraits \u2014 04 (3)",
        "thumbSrc": "/media/collections/family-portraits/04-04-3-sm.webp",
        "src": "/media/collections/family-portraits/04-04-3.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-05",
        "driveId": "1HnLfOP1kximmN5dDX6uD2-HdkiT8RASC",
        "fileName": "05.jpg",
        "alt": "OXYGEN Family Portraits \u2014 05",
        "thumbSrc": "/media/collections/family-portraits/05-05-sm.webp",
        "src": "/media/collections/family-portraits/05-05.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-06",
        "driveId": "1I31BQYSjsjivg9WwZ6CzgTreiiBZpu1G",
        "fileName": "06.jpg",
        "alt": "OXYGEN Family Portraits \u2014 06",
        "thumbSrc": "/media/collections/family-portraits/06-06-sm.webp",
        "src": "/media/collections/family-portraits/06-06.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "family-portraits-07",
        "driveId": "1yXcraUzvWC6r2hWCR3mkX5GQRgbcLQDc",
        "fileName": "07.jpg",
        "alt": "OXYGEN Family Portraits \u2014 07",
        "thumbSrc": "/media/collections/family-portraits/07-07-sm.webp",
        "src": "/media/collections/family-portraits/07-07.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-08",
        "driveId": "1vbaKXcM_vU4lCRhIkkvVCiQP5exYIahk",
        "fileName": "08.jpg",
        "alt": "OXYGEN Family Portraits \u2014 08",
        "thumbSrc": "/media/collections/family-portraits/08-08-sm.webp",
        "src": "/media/collections/family-portraits/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-09",
        "driveId": "1dbVlDDAWjzAA1DQ7_Re3kkERYs2MHKxO",
        "fileName": "09.jpg",
        "alt": "OXYGEN Family Portraits \u2014 09",
        "thumbSrc": "/media/collections/family-portraits/09-09-sm.webp",
        "src": "/media/collections/family-portraits/09-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-10",
        "driveId": "1XV0KwFUL8xtMt2X48E1IIj38ca5xxyV7",
        "fileName": "10.jpg",
        "alt": "OXYGEN Family Portraits \u2014 10",
        "thumbSrc": "/media/collections/family-portraits/10-10-sm.webp",
        "src": "/media/collections/family-portraits/10-10.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-11",
        "driveId": "1ckoifdNVz5p8eTZqwm0GCZtJGmcyMaJO",
        "fileName": "11.jpg",
        "alt": "OXYGEN Family Portraits \u2014 11",
        "thumbSrc": "/media/collections/family-portraits/11-11-sm.webp",
        "src": "/media/collections/family-portraits/11-11.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-12",
        "driveId": "1OKG0Xowzevn-kWsjmkfE-01Lj5hc1YiW",
        "fileName": "12.jpg",
        "alt": "OXYGEN Family Portraits \u2014 12",
        "thumbSrc": "/media/collections/family-portraits/12-12-sm.webp",
        "src": "/media/collections/family-portraits/12-12.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "family-portraits-13",
        "driveId": "1gkSazF8qiVy3xuGk3CVpgWxcJDYN7JkE",
        "fileName": "13.jpg",
        "alt": "OXYGEN Family Portraits \u2014 13",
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
    "driveFolderId": "1BqFna9vLyoF2iGQDpxy-Rrew5RKs0UpB",
    "folderName": "BRAND Potraits",
    "displayTitle": "Brand Portraits",
    "subtitle": "Editorial portraiture & fashion studio studies",
    "category": "Portraits & Fashion",
    "count": 22,
    "photos": [
      {
        "id": "brand-potraits-01",
        "driveId": "1wFF2aO3FhGcjaVLY6WsPZgfZjpUvvUrU",
        "fileName": "01.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 01",
        "thumbSrc": "/media/collections/brand-potraits/01-01-sm.webp",
        "src": "/media/collections/brand-potraits/01-01.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-02",
        "driveId": "1fynluSL4ZMDetK5KrnDpnIMpuzgtNVeo",
        "fileName": "02.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 02",
        "thumbSrc": "/media/collections/brand-potraits/02-02-sm.webp",
        "src": "/media/collections/brand-potraits/02-02.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-03",
        "driveId": "1nh5ziA-YGp3EjXmT81trdcSdaDkdDO8V",
        "fileName": "03.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 03",
        "thumbSrc": "/media/collections/brand-potraits/03-03-sm.webp",
        "src": "/media/collections/brand-potraits/03-03.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-04",
        "driveId": "1iacvSYEPiKZLtbxhAEcLZgDXCiQIMTI8",
        "fileName": "04.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 04",
        "thumbSrc": "/media/collections/brand-potraits/04-04-sm.webp",
        "src": "/media/collections/brand-potraits/04-04.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-05",
        "driveId": "1tEaxFwS7NAJGSuRxIAGGdwl3NJlHYi77",
        "fileName": "05.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 05",
        "thumbSrc": "/media/collections/brand-potraits/05-05-sm.webp",
        "src": "/media/collections/brand-potraits/05-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "brand-potraits-06",
        "driveId": "1UtwKjMJUDYGZz2NzVyQ0jB4dkrFf_NLB",
        "fileName": "06.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 06",
        "thumbSrc": "/media/collections/brand-potraits/06-06-sm.webp",
        "src": "/media/collections/brand-potraits/06-06.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-07",
        "driveId": "11Dfw-x-Mh_HRO3vSmckMqjKni4A8PXNw",
        "fileName": "07.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 07",
        "thumbSrc": "/media/collections/brand-potraits/07-07-sm.webp",
        "src": "/media/collections/brand-potraits/07-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "brand-potraits-08",
        "driveId": "1ydO1lRtMKud9XpxPfpE7oOrsp7XkohiT",
        "fileName": "08.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 08",
        "thumbSrc": "/media/collections/brand-potraits/08-08-sm.webp",
        "src": "/media/collections/brand-potraits/08-08.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-09",
        "driveId": "1HKFh4LeGNaFtu9fOGVzzt5yb91ySTE_j",
        "fileName": "09.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 09",
        "thumbSrc": "/media/collections/brand-potraits/09-09-sm.webp",
        "src": "/media/collections/brand-potraits/09-09.webp",
        "width": 1344,
        "height": 1680
      },
      {
        "id": "brand-potraits-10",
        "driveId": "1QzHJHrQwb3CXgRd1Om-ARnvoZnOdtvl5",
        "fileName": "10.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 10",
        "thumbSrc": "/media/collections/brand-potraits/10-10-sm.webp",
        "src": "/media/collections/brand-potraits/10-10.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-11",
        "driveId": "139knEzsCOrdK8u6nURglYFtV1baGzQg6",
        "fileName": "11.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 11",
        "thumbSrc": "/media/collections/brand-potraits/11-11-sm.webp",
        "src": "/media/collections/brand-potraits/11-11.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-12",
        "driveId": "1hVtFMO8mGhA_lNKpa-bMFSJxUfNU9ucY",
        "fileName": "12.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 12",
        "thumbSrc": "/media/collections/brand-potraits/12-12-sm.webp",
        "src": "/media/collections/brand-potraits/12-12.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "brand-potraits-13",
        "driveId": "19IimnWnTRtxepP1mnUlNZA-MoRxsepq5",
        "fileName": "13.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 13",
        "thumbSrc": "/media/collections/brand-potraits/13-13-sm.webp",
        "src": "/media/collections/brand-potraits/13-13.webp",
        "width": 1680,
        "height": 1120
      },
      {
        "id": "brand-potraits-14",
        "driveId": "17nkXdzpjLUMSRW6AY_tloEh0asfWp0Uu",
        "fileName": "14.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 14",
        "thumbSrc": "/media/collections/brand-potraits/14-14-sm.webp",
        "src": "/media/collections/brand-potraits/14-14.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-15",
        "driveId": "1mgpBORURGq_3nzs9r30KMWOXg_3cMEUL",
        "fileName": "15.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 15",
        "thumbSrc": "/media/collections/brand-potraits/15-15-sm.webp",
        "src": "/media/collections/brand-potraits/15-15.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-16",
        "driveId": "18MeuwPe2mpyicGjZ3ryHfAk7kSOZFDd3",
        "fileName": "16.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 16",
        "thumbSrc": "/media/collections/brand-potraits/16-16-sm.webp",
        "src": "/media/collections/brand-potraits/16-16.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-17",
        "driveId": "167482JjK0D7jM1AopvfifjMra43vlwcG",
        "fileName": "17.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 17",
        "thumbSrc": "/media/collections/brand-potraits/17-17-sm.webp",
        "src": "/media/collections/brand-potraits/17-17.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-18",
        "driveId": "1qIFY8MvlfvH2izojei8M8UYauKWj86aQ",
        "fileName": "18.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 18",
        "thumbSrc": "/media/collections/brand-potraits/18-18-sm.webp",
        "src": "/media/collections/brand-potraits/18-18.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-19",
        "driveId": "1hnWO-ELmejS8xnyrKLtcDqcST9VsX84A",
        "fileName": "19.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 19",
        "thumbSrc": "/media/collections/brand-potraits/19-19-sm.webp",
        "src": "/media/collections/brand-potraits/19-19.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-20",
        "driveId": "10CMKV8SGSmdmYfci0R4k-d2X0EYX46Fs",
        "fileName": "20.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 20",
        "thumbSrc": "/media/collections/brand-potraits/20-20-sm.webp",
        "src": "/media/collections/brand-potraits/20-20.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "id": "brand-potraits-21",
        "driveId": "1WBsvzU9_W9m6_UpAp_hLj4gu1sNpifds",
        "fileName": "21.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 21",
        "thumbSrc": "/media/collections/brand-potraits/21-21-sm.webp",
        "src": "/media/collections/brand-potraits/21-21.webp",
        "width": 1120,
        "height": 1680
      },
      {
        "id": "brand-potraits-22",
        "driveId": "1xpOB01JmfbL-b8vHPWHDWiVngnabUgP1",
        "fileName": "22.jpg",
        "alt": "OXYGEN Brand Portraits \u2014 22",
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
    "driveFolderId": "1nH_kSuw5Np3aVZBBqVfE7JqiiLnXBaNx",
    "folderName": "HOME PAGE",
    "displayTitle": "Signature Horizons",
    "subtitle": "Widescreen hero compositions from the studio archive",
    "category": "Editorial",
    "count": 11,
    "photos": [
      {
        "id": "home-page-01",
        "driveId": "1t5XDd2UiUSkKJzosoAkD0R6OHxqkS6fo",
        "fileName": "01.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 01",
        "thumbSrc": "/media/collections/home-page/01-01-sm.webp",
        "src": "/media/collections/home-page/01-01.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-02",
        "driveId": "1yyG0M42a2uTRrefph5VeF6nRFQUXxZqP",
        "fileName": "02.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 02",
        "thumbSrc": "/media/collections/home-page/02-02-sm.webp",
        "src": "/media/collections/home-page/02-02.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-03",
        "driveId": "1WWbg74gmIV3AYAtFYXi-JOtlQRVP4VN1",
        "fileName": "03.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 03",
        "thumbSrc": "/media/collections/home-page/03-03-sm.webp",
        "src": "/media/collections/home-page/03-03.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-04",
        "driveId": "1q_gMmuW6HeMfD-l0_lM_yPBxhWU2zqTM",
        "fileName": "04.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 04",
        "thumbSrc": "/media/collections/home-page/04-04-sm.webp",
        "src": "/media/collections/home-page/04-04.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-05",
        "driveId": "1L0M4ZhdDQ5rtbM-Rh6Fce-QJhbJYcYic",
        "fileName": "05.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 05",
        "thumbSrc": "/media/collections/home-page/05-05-sm.webp",
        "src": "/media/collections/home-page/05-05.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-06",
        "driveId": "1Bp28k5HwrZdviGTUwGTmwPY5dDHoeLGG",
        "fileName": "05.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 05",
        "thumbSrc": "/media/collections/home-page/06-05-sm.webp",
        "src": "/media/collections/home-page/06-05.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-07",
        "driveId": "1d5ANKgCA3n-EyZ6xtaN03dSCE1hFvLPD",
        "fileName": "06.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 06",
        "thumbSrc": "/media/collections/home-page/07-06-sm.webp",
        "src": "/media/collections/home-page/07-06.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-08",
        "driveId": "1kiZh9DEaGs9sSdqxQ69HC9jtCXEKBB0I",
        "fileName": "07.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 07",
        "thumbSrc": "/media/collections/home-page/08-07-sm.webp",
        "src": "/media/collections/home-page/08-07.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-09",
        "driveId": "1xX2-vs_IEHD_dNN7m9f1cfN9P4097-Y3",
        "fileName": "08.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 08",
        "thumbSrc": "/media/collections/home-page/09-08-sm.webp",
        "src": "/media/collections/home-page/09-08.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-10",
        "driveId": "1uzmEd9ppSbe8z3s4j4-yAzdJ2ojceUPg",
        "fileName": "09.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 09",
        "thumbSrc": "/media/collections/home-page/10-09-sm.webp",
        "src": "/media/collections/home-page/10-09.webp",
        "width": 2200,
        "height": 1467
      },
      {
        "id": "home-page-11",
        "driveId": "1AdwM8ThI_De1NtlqO9HC8wEqc7mjGv88",
        "fileName": "10.jpg",
        "alt": "OXYGEN Signature Horizons \u2014 10",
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
    "driveId": "10Tml2qvGAge6K2anE8X3cOc17lAZG9mi",
    "folderName": "VIDEOS",
    "fileName": "Kiran & Pavithraa Engagement Film.mp4",
    "title": "Kiran & Pavithraa Engagement Film",
    "category": "Engagement",
    "poster": "/media/video-posters/01-kiran-pavithraa-engagement-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=10Tml2qvGAge6K2anE8X3cOc17lAZG9mi&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/10Tml2qvGAge6K2anE8X3cOc17lAZG9mi/preview",
    "driveViewUrl": "https://drive.google.com/file/d/10Tml2qvGAge6K2anE8X3cOc17lAZG9mi/view"
  },
  {
    "id": "film-02",
    "index": "02",
    "driveId": "1JLftKOJMdHS7OSZwuoHe_yORwOV_CN7C",
    "folderName": "VIDEOS",
    "fileName": "Kishore & Mekha Wedding Film.mp4",
    "title": "Kishore & Mekha Wedding Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/02-kishore-mekha-wedding-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1JLftKOJMdHS7OSZwuoHe_yORwOV_CN7C&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1JLftKOJMdHS7OSZwuoHe_yORwOV_CN7C/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1JLftKOJMdHS7OSZwuoHe_yORwOV_CN7C/view"
  },
  {
    "id": "film-03",
    "index": "03",
    "driveId": "1W8OnEIV0BCnUfgLEsT2vNC8uWk7IMRHj",
    "folderName": "VIDEOS",
    "fileName": "Manoj & Priya.mp4",
    "title": "Manoj & Priya",
    "category": "Wedding Films",
    "poster": "/media/video-posters/03-manoj-priya.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1W8OnEIV0BCnUfgLEsT2vNC8uWk7IMRHj&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1W8OnEIV0BCnUfgLEsT2vNC8uWk7IMRHj/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1W8OnEIV0BCnUfgLEsT2vNC8uWk7IMRHj/view"
  },
  {
    "id": "film-04",
    "index": "04",
    "driveId": "1AJ7zWUYjinuLss-EdkGE2ssbgJ6r3qIU",
    "folderName": "VIDEOS",
    "fileName": "MS Pre Wedding 01.mp4",
    "title": "MS Pre Wedding",
    "category": "Pre-Wedding",
    "poster": "/media/video-posters/04-ms-pre-wedding-01.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1AJ7zWUYjinuLss-EdkGE2ssbgJ6r3qIU&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1AJ7zWUYjinuLss-EdkGE2ssbgJ6r3qIU/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1AJ7zWUYjinuLss-EdkGE2ssbgJ6r3qIU/view"
  },
  {
    "id": "film-05",
    "index": "05",
    "driveId": "1BG-CTg-QTykuyeDhtjWolu1qk-8BLJPB",
    "folderName": "VIDEOS",
    "fileName": "Nithesh - Harish Film.mp4",
    "title": "Nithesh & Harish Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/05-nithesh-harish-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1BG-CTg-QTykuyeDhtjWolu1qk-8BLJPB&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1BG-CTg-QTykuyeDhtjWolu1qk-8BLJPB/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1BG-CTg-QTykuyeDhtjWolu1qk-8BLJPB/view"
  },
  {
    "id": "film-06",
    "index": "06",
    "driveId": "1tcBXjNlDx0p-v6bLa1zrviBpcDV8bdgF",
    "folderName": "VIDEOS",
    "fileName": "Nithesh -Haritha Wedding Story.mp4",
    "title": "Nithesh & Haritha Wedding Story",
    "category": "Wedding Films",
    "poster": "/media/video-posters/06-nithesh-haritha-wedding-story.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1tcBXjNlDx0p-v6bLa1zrviBpcDV8bdgF&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1tcBXjNlDx0p-v6bLa1zrviBpcDV8bdgF/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1tcBXjNlDx0p-v6bLa1zrviBpcDV8bdgF/view"
  },
  {
    "id": "film-07",
    "index": "07",
    "driveId": "1X7vj4KehG8Dumt02Ij5-cLWE9-Q7S7Gt",
    "folderName": "VIDEOS",
    "fileName": "Pavi & Santhosh PreWedding 01.mp4",
    "title": "Pavi & Santhosh PreWedding",
    "category": "Pre-Wedding",
    "poster": "/media/video-posters/07-pavi-santhosh-prewedding-01.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1X7vj4KehG8Dumt02Ij5-cLWE9-Q7S7Gt&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1X7vj4KehG8Dumt02Ij5-cLWE9-Q7S7Gt/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1X7vj4KehG8Dumt02Ij5-cLWE9-Q7S7Gt/view"
  },
  {
    "id": "film-08",
    "index": "08",
    "driveId": "1CBw6LL4Z71GX2keWFnsqTyoEoGySjUjp",
    "folderName": "VIDEOS",
    "fileName": "Pooja & Sai Film 01.mp4",
    "title": "Pooja & Sai Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/08-pooja-sai-film-01.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1CBw6LL4Z71GX2keWFnsqTyoEoGySjUjp&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1CBw6LL4Z71GX2keWFnsqTyoEoGySjUjp/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1CBw6LL4Z71GX2keWFnsqTyoEoGySjUjp/view"
  },
  {
    "id": "film-09",
    "index": "09",
    "driveId": "1vHu3Y2FMVGF28Mz59AmP0HIDBRbzY2se",
    "folderName": "VIDEOS",
    "fileName": "Sakthi & Akshay PreWedding Film.mp4",
    "title": "Sakthi & Akshay PreWedding Film",
    "category": "Pre-Wedding",
    "poster": "/media/video-posters/09-sakthi-akshay-prewedding-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1vHu3Y2FMVGF28Mz59AmP0HIDBRbzY2se&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1vHu3Y2FMVGF28Mz59AmP0HIDBRbzY2se/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1vHu3Y2FMVGF28Mz59AmP0HIDBRbzY2se/view"
  },
  {
    "id": "film-10",
    "index": "10",
    "driveId": "1AhjCGrMXV6Frwhsl0jSWYxocYBMv9uLy",
    "folderName": "VIDEOS",
    "fileName": "Thomas & Sandra Wedding Film.mp4",
    "title": "Thomas & Sandra Wedding Film",
    "category": "Wedding Films",
    "poster": "/media/video-posters/10-thomas-sandra-wedding-film.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1AhjCGrMXV6Frwhsl0jSWYxocYBMv9uLy&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1AhjCGrMXV6Frwhsl0jSWYxocYBMv9uLy/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1AhjCGrMXV6Frwhsl0jSWYxocYBMv9uLy/view"
  },
  {
    "id": "film-11",
    "index": "11",
    "driveId": "1hqXFZwWGQzU3j9F9lCMGneq817S6fx35",
    "folderName": "VIDEOS",
    "fileName": "WEDDING Bus Story.mp4",
    "title": "WEDDING Bus Story",
    "category": "Wedding Films",
    "poster": "/media/video-posters/11-wedding-bus-story.webp?v=3",
    "width": 1920,
    "height": 1080,
    "streamUrl": "https://drive.usercontent.google.com/download?id=1hqXFZwWGQzU3j9F9lCMGneq817S6fx35&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1hqXFZwWGQzU3j9F9lCMGneq817S6fx35/preview",
    "driveViewUrl": "https://drive.google.com/file/d/1hqXFZwWGQzU3j9F9lCMGneq817S6fx35/view"
  }
];
