# MYAPI - Self-Hosted Lottery API System

Replicates the external API structure from `draw.ar-lottery01.com` so you can host it on your own domain.

## Structure

```
myapi/
├── config.php              # Database & game configuration
├── index.php               # Main API router (handles all endpoints)
├── generate_json.php       # Static JSON generator (run via cron)
├── test_api.php            # Test script
├── .htaccess               # Apache URL rewriting
├── json_output/            # Generated static JSON files
└── README.md               # This file
```

## Supported Games & Variants

| Game | Variants | Endpoint Prefix |
|------|----------|-----------------|
| WinGo | 1M, 3M, 5M, 30S | `WinGo_1M`, `WinGo_3M`, `WinGo_5M`, `WinGo_30S` |
| K3 | 1M, 3M, 5M, 10M | `K3_1M`, `K3_3M`, `K3_5M`, `K3_10M` |
| 5D | 1M, 3M, 5M, 10M | `5D_1M`, `5D_3M`, `5D_5M`, `5D_10M` |
| TRX | 1M, 3M, 5M, 10M | `TRX_1M`, `TRX_3M`, `TRX_5M`, `TRX_10M` |

## API Endpoints

All endpoints follow the pattern: `/{game}_{variant}/{endpoint}.json`

### 1. GetHistoryIssuePage.json
Returns paginated history data.

**GET** `/WinGo_1M/GetHistoryIssuePage.json?pageNo=1&pageSize=20`

Response:
```json
{
  "code": 0,
  "msg": "Succeed",
  "data": {
    "list": [
      {"issueNumber": "20240115050001", "number": "7", "colour": "green"},
      ...
    ],
    "totalPage": 10,
    "pageNo": 1,
    "pageSize": 20,
    "totalCount": 200
  }
}
```

### 2. GetGameIssue.json
Returns current and next period info.

**GET** `/WinGo_1M/GetGameIssue.json`

Response:
```json
{
  "code": 0,
  "msg": "Succeed",
  "data": {
    "current": {
      "issueNumber": "20240115050001",
      "startTime": "2024-01-15 10:00:00",
      "endTime": "2024-01-15 10:01:00"
    },
    "intervalMinute": 1,
    "state": 1
  }
}
```

### 3. GetLongDragon.json
Returns game info + history for dragon/tiger.

**GET** `/WinGo_1M/GetLongDragon.json`

### 4. GetWinTheLotteryResult.json
Returns result for a specific issue (POST).

**POST** `/WinGo_1M/GetWinTheLotteryResult.json`
```json
{"issueNumber": ["20240115050001"]}
```

## Setup Instructions

### 1. Database Configuration
Edit `config.php`:
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'club532583_api');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

### 2. Required Database Tables
For each game variant, you need tables:
- `gelluonduhogu{suffix}` - Periods
- `gellaluhogiondu_phalitansa{suffix}` - Results
- `bajikattuttate{suffix}` - Bets

Suffixes:
- WinGo 1M: `` (empty)
- WinGo 3M: `_drei`
- WinGo 5M: `_funf`
- WinGo 30S: `30`
- K3 1M: `_kemuru`
- K3 3M: `_kemuru_drei`
- K3 5M: `_kemuru_funf`
- K3 10M: `_kemuru_zehn`
- 5D 1M: `_aidudi`
- 5D 3M: `_aidudi_drei`
- 5D 5M: `_aidudi_funf`
- 5D 10M: `_aidudi_zehn`
- TRX 1M: `_trx`
- TRX 3M: `_trx_drei`
- TRX 5M: `_trx_funf`
- TRX 10M: `_trx_zehn`

### 3. Apache/Nginx Setup

**Apache:** Place `.htaccess` in the myapi folder.

**Nginx:**
```nginx
location /myapi/ {
    try_files $uri $uri/ /myapi/index.php?$query_string;
}
```

### 4. Run Static JSON Generator (Optional)
For static file serving like the original API:

```bash
# Run every 30 seconds via cron
* * * * * php /path/to/myapi/generate_json.php
* * * * * sleep 30 && php /path/to/myapi/generate_json.php
```

This creates files in `json_output/`:
- `WinGo_1M.json`
- `WinGo_3M.json`
- `WinGo_5M.json`
- `WinGo_30S.json`
- `K3_1M.json`
- etc.

Then serve statically:
```nginx
location /WinGo_1M.json {
    alias /path/to/myapi/json_output/WinGo_1M.json;
}
```

### 5. Test the API
```bash
php test_api.php
```

## Frontend Integration

Update your frontend config to use your domain:
```javascript
// Instead of: https://draw.ar-lottery01.com/WinGo/WinGo_1M.json
// Use:        https://yourdomain.com/myapi/WinGo_1M/GetHistoryIssuePage.json
```

In `page-saasLottery-D5-6f36c813.js`, the API calls are made via `Jo()` function:
```javascript
function Jo({lotteryCode, gameCode}) {
    return en.get(`/${lotteryCode}/${gameCode}.json`)
}
```

Update the base URL in axios config to point to your API.

## Adding New Games

1. Add to `$GAME_CONFIG` in `config.php`
2. Create database tables with appropriate suffix
3. Done! Endpoints automatically work.

## Fallback to External API

If database is empty, the API automatically fetches from:
- `https://draw.ar-lottery01.com/WinGo/WinGo_1M.json`
- etc.

Configure in `$EXTERNAL_API` in `config.php`.