var APP_DATA = {
  "scenes": [
    {
      "id": "0-tennis-court",
      "name": "Tennis court",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 3.14,
        "fov": 1.0
      },
      "linkHotspots": [
        {
          "yaw": -0.7078144053309181,
          "pitch": 0.09698828669186454,
          "rotation": 0,
          "target": "2-exercise-area"
        },
        {
          "yaw": 0.2789843412519222,
          "pitch": 0.08306254316168982,
          "rotation": 0,
          "target": "3-playground-2"
        },
        {
          "yaw": -0.22062775327315975,
          "pitch": 0.11647486573601995,
          "rotation": 0,
          "target": "4-path"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-exercise-area",
      "name": "Exercise pavilion",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.0
      },
      "linkHotspots": [
        {
          "yaw": 0.6495160297626015,
          "pitch": -0.03358733873351483,
          "rotation": 0,
          "target": "0-tennis-court"
        },
        {
          "yaw": -0.8224452393840771,
          "pitch": 0.04378954893816456,
          "rotation": 0,
          "target": "4-path"
        },
        {
          "yaw": -0.29735455262911614,
          "pitch": -0.04243705728288383,
          "rotation": 0,
          "target": "3-playground-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-playground-2",
      "name": "Playground",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 3.14,
        "fov": 1.0
      },
      "linkHotspots": [
        {
          "yaw": 0.03315570206372165,
          "pitch": 0.0756031676704545,
          "rotation": 0,
          "target": "0-tennis-court"
        },
        {
          "yaw": 1.3263054059922723,
          "pitch": 0.14669608544121715,
          "rotation": 0,
          "target": "2-exercise-area"
        },
        {
          "yaw": 1.9658514810272605,
          "pitch": 0.1743285062815616,
          "rotation": 0,
          "target": "4-path"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-path",
      "name": "Path",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1344,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": -1.57,
        "fov": 1.0
      },
      "linkHotspots": [
        {
          "yaw": -0.7842967266078187,
          "pitch": 0.10124266601065735,
          "rotation": 0,
          "target": "2-exercise-area"
        },
        {
          "yaw": -1.9132991323847222,
          "pitch": -0.01485891285396157,
          "rotation": 0,
          "target": "0-tennis-court"
        },
        {
          "yaw": -2.896874534723084,
          "pitch": -0.07545618535291077,
          "rotation": 0,
          "target": "3-playground-2"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
