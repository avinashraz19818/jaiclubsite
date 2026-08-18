<?php
include "../../conn.php";
include "../../functions2.php";

header('Content-Type: application/json; charset=utf-8');
header('Strict-Transport-Security: max-age=31536000');
header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization');
header('Access-Control-Allow-Credentials: true');
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
header('Access-Control-Allow-Origin: ' . $origin);
header('vary: Origin');

date_default_timezone_set("Asia/Kolkata");
$shnunc = date("Y-m-d H:i:s");
$res = [
    'code' => 11,
    'msg' => 'Method not allowed',
    'msgCode' => 12,
    'serviceNowTime' => $shnunc,
];

$shonubody = file_get_contents("php://input");
$shonupost = json_decode($shonubody, true);

if ($_SERVER['REQUEST_METHOD'] != 'GET') {
    if (isset($shonupost['language']) && isset($shonupost['random']) && isset($shonupost['signature']) && isset($shonupost['timestamp'])) {
        $language = htmlspecialchars(mysqli_real_escape_string($conn, $shonupost['language']));
        $random = htmlspecialchars(mysqli_real_escape_string($conn, $shonupost['random']));
        $signature = htmlspecialchars(mysqli_real_escape_string($conn, $shonupost['signature']));
        $shonustr = '{"language":'.$language.',"random":"'.$random.'"}';
        $shonusign = strtoupper(md5($shonustr));
        
        if ($shonusign != $signature) {
            $bearer = explode(" ", $_SERVER['HTTP_AUTHORIZATION']);
            $author = $bearer[1];
            $is_jwt_valid = is_jwt_valid($author);
            $data_auth = json_decode($is_jwt_valid, 1);
            
            if ($data_auth['status'] === 'Success') {
                $sesquery = "SELECT akshinak FROM shonu_subjects WHERE akshinak = '$author'";
                $sesresult = $conn->query($sesquery);
                $sesnum = mysqli_num_rows($sesresult);
                
                if ($sesnum == 1) {
                    $apiKey = "";
                    $url = "https://trendapi.moonclubs.in/30api.php?api_key=" . $apiKey;
                    
                    $query = "SELECT manual_number FROM gelluonduhogu_30_manual WHERE id = 1";
                    $result = mysqli_query($conn, $query);
                    $row = mysqli_fetch_assoc($result);
                    
                    if (!empty($row['manual_number'])) {
                        $defaultNumber = $row['manual_number'];
                    } else {
                        $ch = curl_init($url);
                        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                        curl_setopt($ch, CURLOPT_HTTPHEADER, ["Content-Type: application/json"]);
                        $response = curl_exec($ch);
                        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
                        curl_close($ch);
                        
                        if ($httpCode == 200 && $response) {
                            $responseData = json_decode($response, true);
                            if (isset($responseData['result']) && !empty($responseData['result'])) {
                                $defaultNumber = $responseData['result'];
                            } else {
                                $defaultNumber = rand(0, 9);
                            }
                        } else {
                            $defaultNumber = rand(0, 9);
                        }
                    }
                    
                    $samasye = "SELECT atadaaidi
                      FROM gelluonduhogu30
                      ORDER BY kramasankhye DESC LIMIT 1";
                    $samasyephalitansa = $conn->query($samasye);
                    $samasyesreni = mysqli_fetch_array($samasyephalitansa);
                    
                    if ($samasyesreni['atadaaidi'] != null) {
                        $gadhipathuli = "SELECT ojana, ketebida
                          FROM bajikattuttate_30
                          WHERE kalaparichaya = ".$samasyesreni['atadaaidi']."
                          ORDER BY parichaya DESC LIMIT 1";
                        $gadhipathuliphala = $conn->query($gadhipathuli);
                        $gadhipathulidhadi = mysqli_num_rows($gadhipathuliphala);
                        
                        if ($gadhipathulidhadi >= 1) {
                            $sabutathya = "SELECT
                                SUM(CASE WHEN ojana = 0 THEN ketebida ELSE 0 END) AS ojana_0_misana,
                                SUM(CASE WHEN ojana = 1 THEN ketebida ELSE 0 END) AS ojana_1_misana,
                                SUM(CASE WHEN ojana = 2 THEN ketebida ELSE 0 END) AS ojana_2_misana,
                                SUM(CASE WHEN ojana = 3 THEN ketebida ELSE 0 END) AS ojana_3_misana,
                                SUM(CASE WHEN ojana = 4 THEN ketebida ELSE 0 END) AS ojana_4_misana,
                                SUM(CASE WHEN ojana = 5 THEN ketebida ELSE 0 END) AS ojana_5_misana,
                                SUM(CASE WHEN ojana = 6 THEN ketebida ELSE 0 END) AS ojana_6_misana,
                                SUM(CASE WHEN ojana = 7 THEN ketebida ELSE 0 END) AS ojana_7_misana,
                                SUM(CASE WHEN ojana = 8 THEN ketebida ELSE 0 END) AS ojana_8_misana,
                                SUM(CASE WHEN ojana = 9 THEN ketebida ELSE 0 END) AS ojana_9_misana,
                                SUM(CASE WHEN ojana = 10 THEN ketebida ELSE 0 END) AS ojana_10_misana,
                                SUM(CASE WHEN ojana = 11 THEN ketebida ELSE 0 END) AS ojana_11_misana,
                                SUM(CASE WHEN ojana = 12 THEN ketebida ELSE 0 END) AS ojana_12_misana,
                                SUM(CASE WHEN ojana = 13 THEN ketebida ELSE 0 END) AS ojana_13_misana,
                                SUM(CASE WHEN ojana = 14 THEN ketebida ELSE 0 END) AS ojana_14_misana
                                FROM `bajikattuttate_30` WHERE `byabaharkarta` NOT IN (SELECT `balakedara` FROM `demo` WHERE `sthiti`='1') AND `kalaparichaya` = ".$samasyesreni['atadaaidi'];
                            $sabutathyaphala = $conn->query($sabutathya);
                            $sabutathyasreni = mysqli_fetch_array($sabutathyaphala);
                            
                            $sunya = ($sabutathyasreni['ojana_0_misana'] * 9) + ($sabutathyasreni['ojana_10_misana'] * 1.5) + ($sabutathyasreni['ojana_12_misana'] * 4.5) + ($sabutathyasreni['ojana_14_misana'] * 2);
                            $ondu = ($sabutathyasreni['ojana_1_misana'] * 9) + ($sabutathyasreni['ojana_11_misana'] * 2) + ($sabutathyasreni['ojana_14_misana'] * 2);
                            $eradu = ($sabutathyasreni['ojana_2_misana'] * 9) + ($sabutathyasreni['ojana_10_misana'] * 2) + ($sabutathyasreni['ojana_14_misana'] * 2);
                            $muru = ($sabutathyasreni['ojana_3_misana'] * 9) + ($sabutathyasreni['ojana_11_misana'] * 2) + ($sabutathyasreni['ojana_14_misana'] * 2);
                            $nalku = ($sabutathyasreni['ojana_4_misana'] * 9) + ($sabutathyasreni['ojana_10_misana'] * 2) + ($sabutathyasreni['ojana_14_misana'] * 2);
                            $aidu = ($sabutathyasreni['ojana_5_misana'] * 9) + ($sabutathyasreni['ojana_11_misana'] * 1.5) + ($sabutathyasreni['ojana_12_misana'] * 4.5) + ($sabutathyasreni['ojana_13_misana'] * 2);
                            $aru = ($sabutathyasreni['ojana_6_misana'] * 9) + ($sabutathyasreni['ojana_10_misana'] * 2) + ($sabutathyasreni['ojana_13_misana'] * 2);
                            $elu = ($sabutathyasreni['ojana_7_misana'] * 9) + ($sabutathyasreni['ojana_11_misana'] * 2) + ($sabutathyasreni['ojana_13_misana'] * 2);
                            $entu = ($sabutathyasreni['ojana_8_misana'] * 9) + ($sabutathyasreni['ojana_10_misana'] * 2) + ($sabutathyasreni['ojana_13_misana'] * 2);
                            $ombattu = ($sabutathyasreni['ojana_9_misana'] * 9) + ($sabutathyasreni['ojana_11_misana'] * 2) + ($sabutathyasreni['ojana_13_misana'] * 2);
                            
                            $sanhkyagudika = array($sunya, $ondu, $eradu, $muru, $nalku, $aidu, $aru, $elu, $entu, $ombattu);
                            $kanistha = min($sanhkyagudika);
                            
                            $url = 'https://jdb.delhigame.club/win30.php';
                            $latestNumber = @file_get_contents($url);
                            
                            if ($latestNumber === false || trim($latestNumber) === '') {
                                $kadimesucyanka = $defaultNumber;
                            } else {
                                $kadimesucyanka = $defaultNumber;
                            }
                            
                            $pachare = mysqli_query($conn, "SELECT sankhye FROM `hastacalita_phalitansa30` WHERE sthiti = '1' LIMIT 1");
                            $achiki = mysqli_num_rows($pachare);
                            if ($achiki == 1) {
                                $thaka = mysqli_fetch_array($pachare);
                                $kadimesucyanka = $thaka['sankhye'];
                            }
                            
                            if ($kadimesucyanka == 0) {
                                $banna = 'red,violet';
                            } else if ($kadimesucyanka == 5) {
                                $banna = 'green,violet';
                            } else if ($kadimesucyanka == 1 || $kadimesucyanka == 3 || $kadimesucyanka == 7 || $kadimesucyanka == 9) {
                                $banna = 'green';
                            } else if ($kadimesucyanka == 2 || $kadimesucyanka == 4 || $kadimesucyanka == 6 || $kadimesucyanka == 8) {
                                $banna = 'red';
                            }
                            $dinanka = date('Y-m-d H:i:s');
                            
                            $yadrcchikasanke = array_fill(0, 4, null);
                            for ($i = 0; $i < 4; $i++) {
                                $yadrcchikasanke[$i] = rand(1, 9);
                            }
                            $yadrcchikasanke[] = $kadimesucyanka;
                            $yadrcchikasankhye = (int)implode('', $yadrcchikasanke);
                            
                            $tathya = mysqli_query($conn, "INSERT INTO `gellaluhogiondu_phalitansa_30` (`kalaparichaya`,`bele`,`phalitansa`,`banna`,`phalitansadaprakara`,`dinankavannuracisi`) VALUES ('".$samasyesreni['atadaaidi']."','".$yadrcchikasankhye."','".$kadimesucyanka."','".$banna."','uncensored','".$dinanka."')");
                            
                            if ($kadimesucyanka == 0) {
                                $multipliers = [
                                    '10' => 1.5,
                                    '12' => 4.5,
                                    '0' => 9,
                                    '14' => 2
                                ];
                            } else if ($kadimesucyanka == 5) {
                                $multipliers = [
                                    '11' => 1.5,
                                    '12' => 4.5,
                                    '5' => 9,
                                    '13' => 2
                                ];
                            } else if (in_array($kadimesucyanka, [1,3,7,9])) {
                                $multipliers = [
                                    '11' => 2,
                                    '1' => 9,
                                    '14' => 2
                                ];
                            } else {
                                $multipliers = [
                                    '10' => 2,
                                    '2' => 9,
                                    '14' => 2
                                ];
                            }
                            
                            foreach ($multipliers as $ojana => $mult) {
                                $nabikarana = "UPDATE bajikattuttate_30 set phalaphala = 'gagner', sesabida = ROUND(sesabida * $mult, 2), ergebnis = '".$kadimesucyanka."', zufallig = '".$yadrcchikasankhye."', tiarikala = '".$dinanka."' WHERE kalaparichaya = '".$samasyesreni['atadaaidi']."' AND ojana = '$ojana'";
                                $conn->query($nabikarana);
                                $nabikarana = "UPDATE shonu_kaichila
                                INNER JOIN (
                                    SELECT byabaharkarta, SUM(sesabida) AS total_paid
                                    FROM bajikattuttate_30
                                    WHERE kalaparichaya = '".$samasyesreni['atadaaidi']."' 
                                    AND ojana = '$ojana' 
                                    AND phalaphala ='gagner'
                                    GROUP BY byabaharkarta
                                )  AS subquery ON shonu_kaichila.balakedara = subquery.byabaharkarta
                                SET shonu_kaichila.motta = TRUNCATE(shonu_kaichila.motta + subquery.total_paid, 2)
                                ";
                                $conn->query($nabikarana);
                            }
                            
                            $nabikarana_dui = "UPDATE bajikattuttate_30 set ergebnis = '".$kadimesucyanka."', zufallig = '".$yadrcchikasankhye."', tiarikala = '".$dinanka."' WHERE kalaparichaya = '".$samasyesreni['atadaaidi']."'";
                            $conn->query($nabikarana_dui);
                        } else {
                            $url = 'https://jdb.delhigame.club/win30.php';
                            $latestNumber = @file_get_contents($url);
                            
                            if ($latestNumber === false || trim($latestNumber) === '') {
                                $yadrcchika = $defaultNumber;
                            } else {
                                $yadrcchika = $defaultNumber;
                            }
                            
                            if ($yadrcchika == 0) {
                                $banna = 'red,violet';
                            } else if ($yadrcchika == 5) {
                                $banna = 'green,violet';
                            } else if ($yadrcchika == 1 || $yadrcchika == 3 || $yadrcchika == 7 || $yadrcchika == 9) {
                                $banna = 'green';
                            } else if ($yadrcchika == 2 || $yadrcchika == 4 || $yadrcchika == 6 || $yadrcchika == 8) {
                                $banna = 'red';
                            }
                            $dinanka = date('Y-m-d H:i:s');
                            
                            $yadrcchikasanke = array_fill(0, 4, null);
                            for ($i = 0; $i < 4; $i++) {
                                $yadrcchikasanke[$i] = rand(1, 9);
                            }
                            $yadrcchikasanke[] = $yadrcchika;
                            $yadrcchikasankhye = (int)implode('', $yadrcchikasanke);
                            
                            $tathya = mysqli_query($conn, "INSERT INTO `gellaluhogiondu_phalitansa_30` (`kalaparichaya`,`bele`,`phalitansa`,`banna`,`phalitansadaprakara`,`dinankavannuracisi`) VALUES ('".$samasyesreni['atadaaidi']."','".$yadrcchikasankhye."','".$yadrcchika."','".$banna."','shonu','".$dinanka."')");
                        }
                    }
                    
                    $res['data'] = ['result' => 'generated', 'issueNumber' => $samasyesreni['atadaaidi']];
                    $res['code'] = 0;
                    $res['msg'] = 'Succeed';
                    $res['msgCode'] = 0;
                    http_response_code(200);
                    echo json_encode($res);
                } else {
                    $res['code'] = 4;
                    $res['msg'] = 'No operation permission';
                    $res['msgCode'] = 2;
                    http_response_code(401);
                    echo json_encode($res);
                }
            } else {
                $res['code'] = 4;
                $res['msg'] = 'No operation permission';
                $res['msgCode'] = 2;
                http_response_code(401);
                echo json_encode($res);
            }
        } else {
            $res['code'] = 5;
            $res['msg'] = 'Wrong signature';
            $res['msgCode'] = 3;
            http_response_code(200);
            echo json_encode($res);
        }
    } else {
        $res['code'] = 7;
        $res['msg'] = 'Param is Invalid';
        $res['msgCode'] = 6;
        http_response_code(200);
        echo json_encode($res);
    }
} else {
    http_response_code(405);
    echo json_encode($res);
}
?>