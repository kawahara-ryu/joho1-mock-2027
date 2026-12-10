/**
 * 2027年 共通テスト「情報Ⅰ」本命予想模試（60分・全4大問・100点満点）
 * 完全オリジナル問題データ・SVG図表・表・DNCLトレースデータ・公開済み35本アプリ復習直行リンク
 * ※ 全設問の正解選択肢・誤答選択肢の文字数バランス（文長バイアス0）および検算済み数値で構成
 */

const GH_BASE = 'https://kawahara-ryu.github.io';

window.MOCK_EXAM_2027 = {
    meta: {
        title: '2027年 共通テスト「情報Ⅰ」本命予想模試',
        subtitle: '60分・全4大問・100点満点 脱力虚無オールスターズ直前実戦模試',
        totalScore: 100,
        timeLimitSec: 3600,
        nationalAvgRef: 56.59,
        passcode: '未出題トレンドと検算で2027情報Iを完全攻略だペン'
    },

    // テスト直前スマホ用カンペ画像（9:16 PNG）用の最重要公式4選
    cramFormulas: [
        {
            head: '① ハフマン符号化 ＆ PCM音声データ量',
            body: '出現頻度が高い文字ほど短い符号を割当て、固定長(ceil(log2 N))と比較。音声(B) = 標本化Hz × 量子化bit × チャネル数 × 秒 ÷ 8。'
        },
        {
            head: '② UTF-8 3バイト復号 ＆ RDB正規化・排他制御',
            body: '1110xxxx 10xxxxxx 10xxxxxx の x を16bit連結→4bitずつ16進(U+XXXX)へ。同時更新事故はロック(排他制御)で防ぐ。'
        },
        {
            head: '③ DNCL 関数・2次元配列 ＆ バブルソート・二分探索',
            body: 'シフトは0〜n-2、3×3平均はCopy分離＋端除外。バブル改良はchanged==0で早期終了、二分探索はhidari=mannaka+1（+1忘れは無限ループ！）。'
        },
        {
            head: '④ 移動平均・残差プロット(±3σ)・因果関係3条件',
            body: '移動平均は短期ノイズをならすが幅を広げると両端欠落増＆反応鈍化。残差=実測−推定。因果は「逆因果」と「第三の要因」を必ず疑う。'
        }
    ],

    // 虎の巻（公式・読解コツ集）モーダル用タブ
    toraTabs: [
        {
            label: '第1問：圧縮・音・ログ・論理',
            html: `
                <h4>🧩 ハフマン木と固定長比較</h4>
                <ul>
                    <li>出現回数が<strong>小さい2つ</strong>を毎回合体させて木を作る。左枝=<code>0</code>、右枝=<code>1</code> ならどの符号も他の符号の先頭にならない（接頭語条件）。</li>
                    <li>N種類の固定長は <code>2^k >= N</code> を満たす最小の整数 <code>k bit</code>（例：5種類なら <code>2^3 = 8</code> で 3 bit）。</li>
                </ul>
                <h4>🌐 Webアクセスログ ＆ ルータ転送表</h4>
                <ul>
                    <li>HTTPステータス：<code>200 OK</code>（正常）、<code>404 Not Found</code>（ファイル未発見）、<code>500 Internal Server Error</code>（サーバ内部障害）。</li>
                    <li>ルータA→B→Aのように次ホップが互いを指すと<strong>ルーティングループ</strong>が発生し、TTLが0で破棄される。</li>
                </ul>
                <h4>⚡ 複合論理回路の読み方</h4>
                <ul>
                    <li>NOTゲート（○印）が先に掛かる入力を最優先で確認し、<code>AND</code> は両方1、<code>OR</code> は片方でも1で出力1になる。</li>
                </ul>
            `
        },
        {
            label: '第2問：DB・UTF-8・対照実験',
            html: `
                <h4>🗄️ リレーショナルDB 第3正規化 ＆ 排他制御</h4>
                <ul>
                    <li>1つの表に「生徒情報」「商品情報」「注文」を詰め込むと、単価変更時の修正漏れ（<strong>更新時異常</strong>）が起きる。</li>
                    <li>主キーと外部キーで表を分割し、同時注文による二重販売はトランザクションの<strong>排他制御（ロック）</strong>で防ぐ。</li>
                </ul>
                <h4>🔤 UTF-8 3バイト可変長復号</h4>
                <ul>
                    <li>テンプレート <code>1110xxxx 10xxxxxx 10xxxxxx</code> から先頭の制御ビット（<code>1110</code>, <code>10</code>, <code>10</code>）を取り除き、残り <code>4+6+6 = 16 bit</code> を4bitずつ16進数4桁に直す。</li>
                </ul>
                <h4>🎲 対照実験（要因の切り分け）</h4>
                <ul>
                    <li>パラメータAの効果を調べたいときは、<strong>パラメータBを固定してAだけ変えた2条件</strong>を比較するのが大原則。</li>
                </ul>
            `
        },
        {
            label: '第3問：DNCL関数・2次元配列',
            html: `
                <h4>📦 配列シフトと break 抜けバグ</h4>
                <ul>
                    <li>要素数 <code>n</code> の配列を左へ1つ詰めるループは <code>i = 0</code> から <code>n - 2</code> まで（<code>L[i] = L[i + 1]</code>）。<code>n - 1</code> まで回すと配列外参照エラーになる。</li>
                    <li>先頭の空き枠だけ埋めたいループで <code>繰り返しを抜ける</code> を忘れると、後ろの空き枠すべてが同じ値で塗りつぶされる。</li>
                </ul>
                <h4>🖼️ 2次元配列 3×3 ぼかしフィルタ</h4>
                <ul>
                    <li>外周（行 <code>0</code>, <code>tate - 1</code> と列 <code>0</code>, <code>yoko - 1</code>）は3×3の隣が存在しないため、ループは <code>1</code> から <code>tate - 2</code> / <code>yoko - 2</code> とする。</li>
                    <li>元配列 <code>G</code> を直接上書きすると、次の画素が「すでにぼかした後の値」を参照してしまうため、必ず複製配列 <code>Copy</code> へ書き込む。</li>
                </ul>
                <h4>🥋 バブルソート早期終了改良 ＆ 二分探索</h4>
                <ul>
                    <li>バブルソートの内側上限は <code>n - 2 - i</code>。交換有無フラグ <code>changed == 0</code> なら整列済みと判定し、無駄な比較を打ち切る。</li>
                    <li>二分探索は必ず<strong>昇順整列済み配列</strong>が前提。<code>hidari = mannaka + 1</code> / <code>migi = mannaka - 1</code> の <code>±1</code> を忘れると範囲が縮まらず無限ループになる！</li>
                </ul>
            `
        },
        {
            label: '第4問：移動平均・残差・因果',
            html: `
                <h4>📈 時系列データの移動平均（2026追試型）</h4>
                <ul>
                    <li>日別データの短期的な上下動（ノイズ）をならし、全体の傾向を見やすくする平滑化手法。前後 <code>±1日</code> の3日移動平均なら3日分の平均を中心日に置く。</li>
                    <li>移動平均の幅を広げるほど曲線は<strong>滑らか</strong>になるが、両端で計算できない日数が増え、急変への反応は鈍くなる。</li>
                </ul>
                <h4>📉 残差プロットと ±3σ 外れ値</h4>
                <ul>
                    <li><code>残差 = 実測値 − 推定値</code>。回帰直線の予測精度が高いほど、残差は <code>0</code> の水平ライン付近に狭く集まる。</li>
                    <li>標準偏差 <code>σ</code> の3倍（<code>+3σ</code> より上、または <code>-3σ</code> より下）は異常値・外れ値の候補として注目する。</li>
                </ul>
                <h4>🔍 因果関係が成立する3条件</h4>
                <ol>
                    <li>2変数間に相関（関連）があること</li>
                    <li><strong>時間的順序</strong>：原因が結果より先に起きていること（逆因果の否定）</li>
                    <li><strong>第三の要因（交絡因子）</strong>がないこと（擬似相関の否定）</li>
                </ol>
                <h4>📊 帯グラフ「割合 vs 実数」</h4>
                <ul>
                    <li>帯グラフは100%構成比のため、割合が高くても母数（人数）が少なければ実数は逆転する。必ず <code>母数 × 割合</code> で検算する。</li>
                </ul>
            `
        }
    ],

    // 全4大問データ（配点合計 20 + 30 + 25 + 25 = 100点）
    sections: [
        // ====================================================================
        // 第1問（20点・小問集合4題・8空欄）
        // ====================================================================
        {
            id: 'sec1',
            number: 1,
            shortTitle: '第1問',
            title: '第1問 小問集合（法規・圧縮・音・Webログ・ルータ・論理回路・UD）',
            scoreTotal: 20,
            targetMinutes: 12,
            castName: '拒否柴警備員 ＆ ボクバナナ ＆ たこ焼き技師 ＆ おにぎり電気係',
            castQuote: '「小問集合はスピード命だワン。12分以内に20点満点をかき集めて、余った時間を第3問へ回すペン。」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第1問（配点 20点 / 目安12分）</span>
                    <p>次の問1〜問4に答えよ。文化祭実行委員会の脱力オールスターズが、告知サイト制作・スタンプ圧縮・ネットワーク障害対応・自動ドア制御のトラブルを解決している。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　情報社会の法規・権利とセキュリティ初動</h4>
                    <p>文化祭の告知サイトを担当する<strong>拒否柴</strong>のもとへ、部室の共有PCと公開原稿に関する4件の相談が寄せられた。</p>
                    <table class="exam-table">
                        <thead>
                            <tr><th>相談ID</th><th>発生した事象・検討中の作業</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>C-01</td><td>先行研究の記事の一部を告知サイトで紹介したい（引用の要件を確認中）</td></tr>
                            <tr><td>C-02</td><td>生成AIで描いた画像や、校門前で通行人が鮮明に映った写真の掲載可否</td></tr>
                            <tr><td>C-03</td><td>部室PCで偽警告画面の直後に怪しい添付ファイルを開いてしまいマルウェア感染の疑い</td></tr>
                            <tr><td>C-04</td><td>「学校のシステム管理者を名乗る不審な電話」でログインIDとパスワードを聞かれた</td></tr>
                        </tbody>
                    </table>
                    <p class="exam-q-ref">→ 右側の <strong>【ア】【イ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　ハフマン符号化とPCM音声のデータ量</h4>
                    <p><strong>ボクバナナ</strong>は文化祭スタンプの5文字（A, B, C, D, E）からなる100文字のメッセージ（表1）を、出現回数の少ない文字から順に結合した<strong>ハフマン木（図1）</strong>を使って可逆圧縮しようとしている。木の左枝を <code>0</code>、右枝を <code>1</code> とする。</p>

                    <div class="dual-visual-grid">
                        <div>
                            <div class="fig-cap">表1：スタンプ5文字の出現回数（計100文字）</div>
                            <table class="exam-table compact">
                                <thead>
                                    <tr><th>文字</th><th>出現回数</th><th>ハフマン符号</th></tr>
                                </thead>
                                <tbody>
                                    <tr><td><strong>A</strong></td><td>45 回</td><td><code>0</code>（1 bit）</td></tr>
                                    <tr><td><strong>B</strong></td><td>25 回</td><td><code>10</code>（2 bit）</td></tr>
                                    <tr><td><strong>C</strong></td><td>15 回</td><td><code>110</code>（3 bit）</td></tr>
                                    <tr><td><strong>D</strong></td><td>10 回</td><td><code>1111</code>（4 bit）</td></tr>
                                    <tr><td><strong>E</strong></td><td>5 回</td><td><code>1110</code>（4 bit）</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="svg-frame">
                            <div class="fig-cap">図1：スタンプ5文字のハフマン木（左=0, 右=1）</div>
                            <svg viewBox="0 0 360 225" class="exam-svg" aria-label="ハフマン木">
                                <rect x="2" y="2" width="356" height="221" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                                <!-- 枝 -->
                                <line x1="150" y1="30" x2="72" y2="76" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="150" y1="30" x2="225" y2="76" stroke="#F472B6" stroke-width="2.5"/>
                                <line x1="225" y1="76" x2="155" y2="124" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="225" y1="76" x2="275" y2="124" stroke="#F472B6" stroke-width="2.5"/>
                                <line x1="275" y1="124" x2="215" y2="170" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="275" y1="124" x2="312" y2="170" stroke="#F472B6" stroke-width="2.5"/>
                                <line x1="312" y1="170" x2="278" y2="205" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="312" y1="170" x2="338" y2="205" stroke="#F472B6" stroke-width="2.5"/>
                                <!-- 0/1 ラベル -->
                                <text x="98" y="48" fill="#38BDF8" font-size="13" font-weight="900">0</text>
                                <text x="195" y="48" fill="#F472B6" font-size="13" font-weight="900">1</text>
                                <text x="178" y="98" fill="#38BDF8" font-size="13" font-weight="900">0</text>
                                <text x="256" y="98" fill="#F472B6" font-size="13" font-weight="900">1</text>
                                <text x="234" y="144" fill="#38BDF8" font-size="13" font-weight="900">0</text>
                                <text x="300" y="144" fill="#F472B6" font-size="13" font-weight="900">1</text>
                                <text x="284" y="186" fill="#38BDF8" font-size="12" font-weight="900">0</text>
                                <text x="332" y="186" fill="#F472B6" font-size="12" font-weight="900">1</text>
                                <!-- 内部節 -->
                                <circle cx="150" cy="30" r="16" fill="#1E293B" stroke="#FACC15" stroke-width="2"/>
                                <text x="150" y="34" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="800">100</text>
                                <circle cx="225" cy="76" r="15" fill="#1E293B" stroke="#94A3B8" stroke-width="1.8"/>
                                <text x="225" y="80" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="800">55</text>
                                <circle cx="275" cy="124" r="14" fill="#1E293B" stroke="#94A3B8" stroke-width="1.8"/>
                                <text x="275" y="128" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="800">30</text>
                                <circle cx="312" cy="170" r="13" fill="#1E293B" stroke="#94A3B8" stroke-width="1.8"/>
                                <text x="312" y="174" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="800">15</text>
                                <!-- 葉（文字） -->
                                <rect x="42" y="66" width="58" height="24" rx="6" fill="#0EA5E9"/>
                                <text x="71" y="82" text-anchor="middle" fill="#0B132B" font-size="12" font-weight="900">A (45)</text>
                                <rect x="125" y="114" width="58" height="24" rx="6" fill="#22C55E"/>
                                <text x="154" y="130" text-anchor="middle" fill="#0B132B" font-size="12" font-weight="900">B (25)</text>
                                <rect x="184" y="160" width="58" height="24" rx="6" fill="#FACC15"/>
                                <text x="213" y="176" text-anchor="middle" fill="#0B132B" font-size="12" font-weight="900">C (15)</text>
                                <rect x="251" y="196" width="48" height="22" rx="5" fill="#FB923C"/>
                                <text x="275" y="211" text-anchor="middle" fill="#0B132B" font-size="11" font-weight="900">E (5)</text>
                                <rect x="307" y="196" width="48" height="22" rx="5" fill="#F472B6"/>
                                <text x="331" y="211" text-anchor="middle" fill="#0B132B" font-size="11" font-weight="900">D (10)</text>
                            </svg>
                        </div>
                    </div>
                    <p>また、<strong>チルペンギン</strong>は校内アナウンスを<strong>標本化周波数 20,000 Hz、量子化ビット数 16 bit、ステレオ（2チャネル）で 10 秒間</strong>、非圧縮（PCM形式）で録音した（ただし 1 KB = 1,000 B とする）。</p>
                    <p class="exam-q-ref">→ 右側の <strong>【ウ】【エ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　Webサーバアクセスログとルータ転送表の障害解析</h4>
                    <p><strong>たこ焼き技師</strong>が文化祭Webサーバのアクセスログ（表2）と、校内ルータ3台（R1〜R3）の接続・転送表（図2）を点検したところ、複数の異常が見つかった。</p>
                    <div class="fig-cap">表2：ブラウザが <code>/fes.html</code> を開いた際のWebサーバアクセスログ</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>時刻</th><th>リクエスト（メソッド・パス）</th><th>HTTPステータス</th><th>応答サイズ</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>10:00:01.10</td><td><code>GET /fes.html</code></td><td><code>200</code></td><td>3,200 B</td></tr>
                            <tr><td>10:00:01.18</td><td><code>GET /style.css</code></td><td><code>200</code></td><td>1,800 B</td></tr>
                            <tr><td>10:00:01.21</td><td><code>GET /poster.png</code></td><td><code>404</code></td><td>512 B</td></tr>
                            <tr><td>10:00:01.25</td><td><code>GET /api/vote</code></td><td><code>500</code></td><td>240 B</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:10px;">
                        <div class="fig-cap">図2：ルータ3台の接続構成と宛先 <code>192.168.30.0/24</code> 向け転送表</div>
                        <svg viewBox="0 0 560 175" class="exam-svg" aria-label="ルータ接続図と転送表">
                            <rect x="2" y="2" width="556" height="171" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 接続線 -->
                            <line x1="78" y1="62" x2="150" y2="62" stroke="#94A3B8" stroke-width="3"/>
                            <line x1="210" y1="62" x2="290" y2="62" stroke="#F43F5E" stroke-width="3.5" stroke-dasharray="6,4"/>
                            <line x1="350" y1="62" x2="430" y2="62" stroke="#38BDF8" stroke-width="3"/>
                            <line x1="485" y1="62" x2="520" y2="62" stroke="#22C55E" stroke-width="3"/>
                            <!-- ループ矢印 -->
                            <path d="M214,44 Q250,18 286,44" fill="none" stroke="#F43F5E" stroke-width="2.2"/>
                            <path d="M286,80 Q250,104 214,80" fill="none" stroke="#F43F5E" stroke-width="2.2"/>
                            <text x="250" y="25" text-anchor="middle" fill="#FDA4AF" font-size="11" font-weight="900">往復ループ!</text>
                            <!-- LAN1 -->
                            <rect x="14" y="42" width="66" height="40" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
                            <text x="47" y="59" text-anchor="middle" fill="#E0F2FE" font-size="11" font-weight="900">LAN1</text>
                            <text x="47" y="73" text-anchor="middle" fill="#94A3B8" font-size="9">送信元PC</text>
                            <!-- R1 -->
                            <rect x="150" y="40" width="60" height="44" rx="10" fill="#0EA5E9"/>
                            <text x="180" y="67" text-anchor="middle" fill="#0B132B" font-size="15" font-weight="900">R1</text>
                            <!-- R2 -->
                            <rect x="290" y="40" width="60" height="44" rx="10" fill="#F43F5E"/>
                            <text x="320" y="67" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">R2</text>
                            <!-- R3 -->
                            <rect x="430" y="40" width="56" height="44" rx="10" fill="#22C55E"/>
                            <text x="458" y="67" text-anchor="middle" fill="#0B132B" font-size="15" font-weight="900">R3</text>
                            <!-- LAN3 -->
                            <rect x="498" y="34" width="54" height="56" rx="8" fill="#1E293B" stroke="#22C55E" stroke-width="2"/>
                            <text x="525" y="53" text-anchor="middle" fill="#DCFCE7" font-size="10" font-weight="900">LAN3</text>
                            <text x="525" y="67" text-anchor="middle" fill="#86EFAC" font-size="8.5">.30.0/24</text>
                            <text x="525" y="80" text-anchor="middle" fill="#FACC15" font-size="8.5">宛先.30.5</text>
                            <!-- 転送表ボックス -->
                            <rect x="16" y="112" width="166" height="50" rx="6" fill="#111827" stroke="#38BDF8" stroke-width="1.5"/>
                            <text x="99" y="131" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="800">R1 転送表 (宛先 .30.0/24)</text>
                            <text x="99" y="150" text-anchor="middle" fill="#F8FAFC" font-size="12" font-weight="800">次ホップ → R2</text>

                            <rect x="197" y="112" width="166" height="50" rx="6" fill="#2A121C" stroke="#F43F5E" stroke-width="1.8"/>
                            <text x="280" y="131" text-anchor="middle" fill="#FDA4AF" font-size="11" font-weight="800">R2 転送表 (宛先 .30.0/24)</text>
                            <text x="280" y="150" text-anchor="middle" fill="#FEF08A" font-size="12" font-weight="900">次ホップ → R1（異常!）</text>

                            <rect x="378" y="112" width="166" height="50" rx="6" fill="#111827" stroke="#22C55E" stroke-width="1.5"/>
                            <text x="461" y="131" text-anchor="middle" fill="#86EFAC" font-size="11" font-weight="800">R3 転送表 (宛先 .30.0/24)</text>
                            <text x="461" y="150" text-anchor="middle" fill="#F8FAFC" font-size="12" font-weight="800">次ホップ → 直接接続(LAN3)</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【オ】【カ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問4　複合論理回路の解析とアクセシビリティ配慮UI</h4>
                    <p><strong>おにぎり電気係</strong>は、倉庫の自動ドア開閉出力 <code>Y</code>（開=1, 閉=0）を、鍵ロック信号 <code>L</code>（施錠中=1）、内側センサー <code>A</code>（検知=1）、緊急解除ボタン <code>B</code>（押下=1）の3入力で制御する回路（図3）を組んだ。</p>
                    <div class="svg-frame">
                        <div class="fig-cap">図3：自動ドア制御の複合論理回路（出力 Y = 1 でドアが開く）</div>
                        <svg viewBox="0 0 500 160" class="exam-svg" aria-label="複合論理回路図">
                            <rect x="2" y="2" width="496" height="156" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 入力ラベル -->
                            <text x="28" y="42" fill="#F472B6" font-size="15" font-weight="900">L (施錠)</text>
                            <text x="28" y="96" fill="#38BDF8" font-size="15" font-weight="900">A (検知)</text>
                            <text x="28" y="134" fill="#A3E635" font-size="15" font-weight="900">B (緊急)</text>
                            <!-- 入力線 -->
                            <line x1="100" y1="37" x2="170" y2="37" stroke="#F472B6" stroke-width="3"/>
                            <line x1="100" y1="91" x2="175" y2="91" stroke="#38BDF8" stroke-width="3"/>
                            <line x1="100" y1="129" x2="175" y2="129" stroke="#A3E635" stroke-width="3"/>
                            <!-- NOTゲート -->
                            <polygon points="170,21 170,53 206,37" fill="#1E293B" stroke="#F472B6" stroke-width="2.5"/>
                            <circle cx="212" cy="37" r="5" fill="#0B132B" stroke="#F472B6" stroke-width="2.5"/>
                            <text x="186" y="15" text-anchor="middle" fill="#F9A8D4" font-size="11" font-weight="800">NOT</text>
                            <!-- ORゲート -->
                            <path d="M170,79 Q184,110 170,141 L202,141 Q232,141 244,110 Q232,79 202,79 Z" fill="#1E293B" stroke="#38BDF8" stroke-width="2.5"/>
                            <text x="205" y="114" text-anchor="middle" fill="#E0F2FE" font-size="12" font-weight="900">OR</text>
                            <!-- 中間配線 -->
                            <polyline points="217,37 285,37 285,62 320,62" fill="none" stroke="#F472B6" stroke-width="3"/>
                            <polyline points="244,110 285,110 285,88 320,88" fill="none" stroke="#38BDF8" stroke-width="3"/>
                            <!-- ANDゲート -->
                            <path d="M320,48 L356,48 A27,27 0 0,1 356,102 L320,102 Z" fill="#1E293B" stroke="#FACC15" stroke-width="2.5"/>
                            <text x="346" y="79" text-anchor="middle" fill="#FEF08A" font-size="12" font-weight="900">AND</text>
                            <!-- 出力 -->
                            <line x1="383" y1="75" x2="435" y2="75" stroke="#FACC15" stroke-width="3.5"/>
                            <text x="444" y="80" fill="#FACC15" font-size="16" font-weight="900">Y</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【キ】【ク】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q1_1',
                    label: 'ア',
                    points: 2,
                    unit: '第1章：著作権・肖像権・生成AI',
                    prompt: '問1の相談 C-01・C-02 について、著作権・肖像権・生成AIの扱いとして最も適切な記述を選べ。',
                    opts: [
                        '他人の文章を引用する際は主従関係を明確にし、引用部分を区別して出所を明示する。',
                        '非営利の文化祭サイトであれば、許諾なしに商業写真を無断転載しても著作権侵害にならない。',
                        '生成AIが作成した画像は誰の権利も関わらないため、既存キャラに酷似していても自由に販売できる。',
                        '通行人の顔が鮮明に映る写真でも、公道で撮影したものであれば本人の同意なく公開してよい。'
                    ],
                    ans: 0,
                    explain: '適法な引用は「公表済み著作物・公正な慣行・主従関係・明確な区分・出所の明示」を満たす必要がある。非営利でも公衆送信（Web公開）は無断転載NG。AI画像でも依拠性と類似性があれば著作権侵害になり得るし、通行人の鮮明な顔公開は肖像権侵害となる。',
                    reviewApp: { title: '知財鑑定ラボ 著作権とCCライセンス工房', url: `${GH_BASE}/joho1-ch1-ip-copyright/` }
                },
                {
                    id: 'q1_2',
                    label: 'イ',
                    points: 3,
                    unit: '第5章：マルウェア初動・ソーシャルエンジニアリング',
                    prompt: '相談 C-03 の最優先初動対応と、C-04 のように電話等で人の心理を突いて機密情報を聞き出す手口の名称の組合せを選べ。',
                    opts: [
                        'LANケーブルを抜くなどネットワークから遮断する ／ ソーシャルエンジニアリング',
                        'まずPCの電源を強制終了して再起動を繰り返す ／ バッファオーバーフロー攻撃',
                        '画面の案内に従い警告先のサポート番号へ電話する ／ ブルートフォース攻撃',
                        '証拠を残さないよう怪しいファイルだけ手動で削除する ／ クロスサイトスクリプティング'
                    ],
                    ans: 0,
                    explain: 'マルウェア感染が疑われる端末で最優先すべきは「ネットワーク切断（LAN抜線・Wi-Fiオフ）」による二次感染・情報流出の遮断！また、技術的脆弱性ではなく人の隙や信頼を突いてパスワード等を聞き出す手口をソーシャルエンジニアリングと呼ぶ。',
                    reviewApp: { title: 'ねこ検疫所と要塞オフィス（情報セキュリティ）', url: `${GH_BASE}/joho1-ch5-security-office/` }
                },
                {
                    id: 'q1_3',
                    label: 'ウ',
                    points: 3,
                    unit: '第3章：ハフマン符号化・データ圧縮',
                    prompt: '表1と図1のハフマン木で100文字を符号化した総ビット数と、5文字を最小の固定長符号で表した場合からの削減ビット数の組合せを選べ。',
                    opts: [
                        '総ビット数は 200 bit、固定長（3 bit）より 100 bit 削減',
                        '総ビット数は 215 bit、固定長（3 bit）より 85 bit 削減',
                        '総ビット数は 200 bit、固定長（4 bit）より 200 bit 削減',
                        '総ビット数は 240 bit、固定長（3 bit）より 60 bit 削減'
                    ],
                    ans: 0,
                    explain: 'ハフマン総ビット数 = 1×45 + 2×25 + 3×15 + 4×10 + 4×5 = 45+50+45+40+20 = 200 bit。一方5種類を表す最小固定長は 2^2=4 < 5 <= 2^3=8 より 3 bit なので 3×100 = 300 bit。削減量は 300 − 200 = 100 bit！',
                    reviewApp: { title: 'ゲノム文字列圧縮と脱力バイオラボ', url: `${GH_BASE}/joho1-ch3-genome-compress/` }
                },
                {
                    id: 'q1_4',
                    label: 'エ',
                    points: 2,
                    unit: '第3章：音のデジタル化（PCM計算）',
                    prompt: 'チルペンギンが標本化周波数 20,000 Hz、量子化ビット数 16 bit、ステレオ（2チャネル）で 10 秒間録音した非圧縮音声のデータ量（1 KB = 1,000 B）を選べ。',
                    opts: [
                        '800 KB',
                        '400 KB',
                        '1,600 KB',
                        '6,400 KB'
                    ],
                    ans: 0,
                    explain: '20,000 [Hz] × 16 [bit] × 2 [ch] × 10 [秒] = 6,400,000 bit。バイト変換で ÷8 すると 800,000 B = 800 KB！ステレオの「×2」忘れ（400 KB）や「÷8」忘れ（6,400 KB）が共通テストの定番トラップ。',
                    reviewApp: { title: '音のデジタル化とPCM脱力DJブース', url: `${GH_BASE}/joho1-ch3-pcm-dj/` }
                },
                {
                    id: 'q1_5',
                    label: 'オ',
                    points: 3,
                    unit: '第5章：Webアクセスログ・HTTPステータス',
                    prompt: '表2のWebサーバアクセスログから読み取れる事実として最も適切なものを選べ。',
                    opts: [
                        'HTMLとCSSは正常取得できたが、画像ファイルが見つからず、投票APIはサーバ内部エラーとなった。',
                        'HTMLの取得前にCSSと画像が先に要求され、投票APIは正常に処理が完了して応答を返した。',
                        '画像ファイルは認証エラーで拒否され、投票APIはページが恒久的に移転したため転送された。',
                        'HTMLの記述ミスでCSSは読み込まれず、画像ファイルと投票APIはいずれも正常に取得できた。'
                    ],
                    ans: 0,
                    explain: '時刻順に HTML(200 OK)→CSS(200 OK)→poster.png(404 Not Found: ファイル未発見)→/api/vote(500 Internal Server Error: サーバ内部障害) が記録されている。ブラウザはまずHTMLを取得・解析してから外部CSSや画像を要求する。',
                    reviewApp: { title: 'DNSとIPアドレス案内所', url: `${GH_BASE}/joho1-ch5-dns-ip-lab/` }
                },
                {
                    id: 'q1_6',
                    label: 'カ',
                    points: 2,
                    unit: '第5章：ルータ転送表・ルーティングループ',
                    prompt: '図2でLAN1から宛先 192.168.30.5 へのパケットが届かない原因と、正しい修正内容の組合せを選べ。',
                    opts: [
                        'R1とR2間でルーティングループが発生している ／ R2の次ホップを R3 に修正する',
                        'R1からR2への物理回線が断線している ／ R1の次ホップを LAN1 へ折り返すよう修正する',
                        '宛先IPアドレスがMACアドレスと衝突している ／ R3の転送表から直接接続の行を削除する',
                        'R2のDNSキャッシュが期限切れになっている ／ R1とR2のサブネットマスクをすべて0にする'
                    ],
                    ans: 0,
                    explain: 'R1がR2へ転送し、R2が再びR1へ送り返しているためルーティングループが発生し、IPパケットのTTLが0になって破棄される。R2の宛先 192.168.30.0/24 の次ホップを R3 に修正すればLAN3へ到達する。',
                    reviewApp: { title: '回線交換 vs パケット交換（電脳郵便局）', url: `${GH_BASE}/joho1-ch5-circuit-vs-packet/` }
                },
                {
                    id: 'q1_7',
                    label: 'キ',
                    points: 3,
                    unit: '第3章：複合論理回路・真理値表',
                    prompt: '図3の自動ドア制御回路において、出力 Y = 1（開）となる入力 (L, A, B) の組合せ総数と、回路を表す論理式の組合せを選べ。',
                    opts: [
                        '3 通り ／ (NOT L) AND (A OR B)',
                        '4 通り ／ (NOT L) OR (A AND B)',
                        '5 通り ／ NOT (L AND A AND B)',
                        '1 通り ／ (NOT L) AND (A AND B)'
                    ],
                    ans: 0,
                    explain: '上段が NOT L、下段が A OR B、最終段が AND なので論理式は (NOT L) AND (A OR B)。L=0 かつ (A,B)=(0,1),(1,0),(1,1) の計3通りで Y=1 となる。施錠中(L=1)はセンサーや緊急ボタンにかかわらず必ず閉まる設計！',
                    reviewApp: { title: '論理回路と真理値表・ベン図の電脳キッチン', url: `${GH_BASE}/joho1-ch3-adder-kitchen/` }
                },
                {
                    id: 'q1_8',
                    label: 'ク',
                    points: 2,
                    unit: '第2章：UI/UX・アクセシビリティ(UD)',
                    prompt: '視覚障害のある利用者（スクリーンリーダ利用）にも配慮したWeb予約フォームの改善策として最も適切なものを選べ。',
                    opts: [
                        '画像ボタンには内容を表す alt 属性を設定し、エラー箇所は色だけでなく文言でも明示する。',
                        '読み上げ速度を上げるため、見出しタグを使わずすべての文字を画像化して1枚にまとめる。',
                        '入力必須項目は「赤い枠の欄」と色だけで案内し、テキストによるラベル表記を省略する。',
                        'キーボード操作を無効にしてマウスホバー時のみヒントが表示される仕組みに統一する。'
                    ],
                    ans: 0,
                    explain: 'スクリーンリーダは画像の alt 属性や適切なHTML見出し・ラベルを読み上げる。色覚多様性や音声読み上げに配慮し、「赤色だけ」の情報伝達を避けて文字・アイコンを併用するのがアクセシビリティの基本。',
                    reviewApp: { title: '真・クソUI病棟 ＆ 宇宙UDクリニック', url: `${GH_BASE}/joho1-ch2-ui-ud/` }
                }
            ]
        },

        // ====================================================================
        // 第2問（30点＝A 15点 + B 15点・全10空欄）
        // ====================================================================
        {
            id: 'sec2',
            number: 2,
            shortTitle: '第2問',
            title: '第2問 A：学食DB・UTF-8（15点） ／ B：在庫シミュレーション対照実験（15点）',
            scoreTotal: 30,
            targetMinutes: 16,
            castName: 'ちくわ店長 ＆ ボクバナナ（クレープ号）',
            castQuote: '「Aはデータベース正規化＋UTF-8 3バイト復号、Bは乱数トレース＋対照実験だペン。配点30点の大黒柱！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第2問 A（配点 15点）：学食モバイル注文システム（RDB・排他制御・UTF-8）</span>
                    <p><strong>ちくわ店長</strong>の学食ではスマホ事前注文システムを刷新中である。当初はすべての情報を1枚の表（表A-1）で管理していたがトラブルが多発したため、図A-1の3テーブルへ正規化し、同時注文対策とUTF-8文字データの検証を行うことにした。</p>
                </div>

                <div class="sub-block">
                    <div class="fig-cap">表A-1：改善前の「注文一覧表」（1つの表にすべて混在）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>注文ID</th><th>生徒ID</th><th>生徒氏名</th><th>商品ID</th><th>商品名</th><th>単価</th><th>数量</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>O01</td><td>S101</td><td>バナナ</td><td>M01</td><td>虚無うどん</td><td>350</td><td>1</td></tr>
                            <tr><td>O02</td><td>S101</td><td>バナナ</td><td>M02</td><td>ちくわ天</td><td>120</td><td>2</td></tr>
                            <tr><td>O03</td><td>S102</td><td>ペンギン</td><td>M01</td><td>虚無うどん</td><td>350</td><td>1</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:10px;">
                        <div class="fig-cap">図A-1：正規化後のテーブル設計（ER関連図）</div>
                        <svg viewBox="0 0 560 152" class="exam-svg" aria-label="正規化後の3テーブルER図">
                            <rect x="2" y="2" width="556" height="148" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 生徒表 -->
                            <rect x="16" y="24" width="142" height="102" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="2"/>
                            <rect x="16" y="24" width="142" height="28" rx="8" fill="#0284C7"/>
                            <text x="87" y="43" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">生徒表</text>
                            <text x="28" y="74" fill="#FACC15" font-size="12" font-weight="800">🔑 生徒ID (PK)</text>
                            <text x="28" y="98" fill="#E2E8F0" font-size="12">生徒氏名</text>
                            <!-- 注文表 -->
                            <rect x="206" y="18" width="150" height="114" rx="8" fill="#111827" stroke="#F472B6" stroke-width="2"/>
                            <rect x="206" y="18" width="150" height="28" rx="8" fill="#DB2777"/>
                            <text x="281" y="37" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">注文表</text>
                            <text x="218" y="66" fill="#FACC15" font-size="12" font-weight="800">🔑 注文ID (PK)</text>
                            <text x="218" y="87" fill="#38BDF8" font-size="12" font-weight="800">🔗 生徒ID (FK)</text>
                            <text x="218" y="106" fill="#A3E635" font-size="12" font-weight="800">🔗 商品ID (FK)</text>
                            <text x="218" y="124" fill="#E2E8F0" font-size="12">数量</text>
                            <!-- 商品表 -->
                            <rect x="404" y="18" width="142" height="114" rx="8" fill="#111827" stroke="#A3E635" stroke-width="2"/>
                            <rect x="404" y="18" width="142" height="28" rx="8" fill="#65A30D"/>
                            <text x="475" y="37" text-anchor="middle" fill="#0B132B" font-size="13" font-weight="900">商品表</text>
                            <text x="416" y="66" fill="#FACC15" font-size="12" font-weight="800">🔑 商品ID (PK)</text>
                            <text x="416" y="87" fill="#E2E8F0" font-size="12">商品名</text>
                            <text x="416" y="106" fill="#E2E8F0" font-size="12">単価</text>
                            <text x="416" y="124" fill="#E2E8F0" font-size="12">在庫数</text>
                            <!-- 関連線 -->
                            <line x1="158" y1="74" x2="206" y2="82" stroke="#38BDF8" stroke-width="2.5"/>
                            <text x="172" y="68" fill="#38BDF8" font-size="11" font-weight="900">1 : 多</text>
                            <line x1="356" y1="100" x2="404" y2="66" stroke="#A3E635" stroke-width="2.5"/>
                            <text x="366" y="75" fill="#A3E635" font-size="11" font-weight="900">多 : 1</text>
                        </svg>
                    </div>

                    <div class="fig-cap" style="margin-top:10px;">表A-2：同時注文による在庫更新トラブル（残り在庫1個の商品）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>時刻</th><th>端末A の処理</th><th>端末B の処理</th><th>DB上の在庫数</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>12:00.01</td><td>在庫数 <code>1</code> を読み込む</td><td>（待機）</td><td>1</td></tr>
                            <tr><td>12:00.02</td><td>（計算中：1 − 1 = 0）</td><td>在庫数 <code>1</code> を読み込む</td><td>1</td></tr>
                            <tr><td>12:00.04</td><td>在庫数 <code>0</code> を書き込む（注文確定）</td><td>（計算中：1 − 1 = 0）</td><td>0</td></tr>
                            <tr><td>12:00.05</td><td>完了</td><td>在庫数 <code>0</code> を書き込む（二重確定!）</td><td>0（実在庫不足）</td></tr>
                        </tbody>
                    </table>

                    <div class="fig-cap" style="margin-top:10px;">表A-3：UTF-8 3バイト文字の復号規則と対象データ</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>項目</th><th>1バイト目</th><th>2バイト目</th><th>3バイト目</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>UTF-8 形式</td><td><code>1110xxxx</code>（下4bit抽出）</td><td><code>10xxxxxx</code>（下6bit抽出）</td><td><code>10xxxxxx</code>（下6bit抽出）</td></tr>
                            <tr><td>格納データ（16進）</td><td><code>E6</code></td><td><code>83</code></td><td><code>85</code></td></tr>
                        </tbody>
                    </table>
                    <p class="exam-q-ref">→ 右側の <strong>【ケ】【コ】【サ】【シ】【ス】</strong> に解答せよ。</p>
                </div>

                <div class="exam-lead-box" style="margin-top:18px;">
                    <span class="exam-tag">第2問 B（配点 15点）：キッチンカー在庫・補充シミュレーションと対照実験</span>
                    <p><strong>ボクバナナ</strong>は学園祭のクレープ号で、1時間目〜5時間目の<strong>品切れ回数</strong>と終了後の<strong>廃棄数</strong>を調べる確率シミュレーションを作った。初期在庫は <strong>10個</strong> とし、各時間帯の動作規則を次の通り定める。</p>
                </div>

                <div class="sub-block">
                    <ul class="rule-list">
                        <li><strong>注文数 <code>D</code> の決定</strong>：0〜9の一様乱数 <code>r</code> を1つ生成し、<code>r</code> が 0〜2 なら <code>D=2</code>、3〜6 なら <code>D=4</code>、7〜9 なら <code>D=6</code> とする。</li>
                        <li><strong>販売処理</strong>：開始時在庫が <code>D</code> 以上なら <code>在庫 − D</code>。不足なら在庫は <code>0</code> とし、不足数 <code>D − 在庫</code>（品切れ1回）を記録する。</li>
                        <li><strong>終了時補充</strong>：1〜4時間目終了時の在庫が<strong>発注基準 <code>L</code> 以下</strong>なら、次時間開始前に<strong>補充量 <code>Q</code> 個</strong>を追加する（5時間目終了後は補充しない）。</li>
                    </ul>

                    <div class="fig-cap">表B-1：基本案（<code>L = 3, Q = 6</code>）での5時間トレース（乱数列 <code>r = [8, 5, 1, 9, 4]</code>）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>時間帯</th><th>乱数 r</th><th>注文 D</th><th>開始在庫</th><th>販売後在庫</th><th>不足数</th><th>終了時補充(L&lt;=3)</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>1時間目</td><td>8</td><td>6</td><td>10</td><td>4</td><td>0</td><td>なし</td></tr>
                            <tr><td>2時間目</td><td>5</td><td>4</td><td>4</td><td>0</td><td>0</td><td>+6（次開始 6）</td></tr>
                            <tr><td>3時間目</td><td>1</td><td>2</td><td>6</td><td>4</td><td>0</td><td>なし</td></tr>
                            <tr><td>4時間目</td><td>9</td><td>6</td><td>4</td><td>0</td><td><strong>[ ? ]</strong></td><td>+6（次開始 6）</td></tr>
                            <tr><td>5時間目</td><td>4</td><td>4</td><td>6</td><td><strong>[ ? ]</strong></td><td>0</td><td>（最終終了）</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:10px;">
                        <div class="fig-cap">図B-1：各条件での100回試行シミュレーション結果（平均品切れ回数 vs 平均廃棄数）</div>
                        <svg viewBox="0 0 560 198" class="exam-svg" aria-label="シミュレーション比較棒グラフ">
                            <rect x="2" y="2" width="556" height="194" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 左パネル：平均品切れ回数 -->
                            <text x="140" y="24" text-anchor="middle" fill="#FDA4AF" font-size="12.5" font-weight="900">平均品切れ回数（低いほど良い）</text>
                            <line x1="36" y1="150" x2="255" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="36" y1="36" x2="36" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <!-- 基準線 1.0回 -->
                            <line x1="36" y1="50" x2="255" y2="50" stroke="#334155" stroke-dasharray="4,4"/>
                            <text x="30" y="54" text-anchor="end" fill="#94A3B8" font-size="10">1.0</text>
                            <text x="30" y="104" text-anchor="end" fill="#94A3B8" font-size="10">0.5</text>
                            <text x="30" y="153" text-anchor="end" fill="#94A3B8" font-size="10">0</text>
                            <!-- 条件1: 0.85 -->
                            <rect x="56" y="65" width="46" height="85" rx="4" fill="#F43F5E"/>
                            <text x="79" y="59" text-anchor="middle" fill="#FECDD3" font-size="11" font-weight="900">0.85回</text>
                            <text x="79" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件①</text>
                            <text x="79" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=6</text>
                            <!-- 条件2: 0.22 -->
                            <rect x="124" y="128" width="46" height="22" rx="4" fill="#22C55E"/>
                            <text x="147" y="121" text-anchor="middle" fill="#BBF7D0" font-size="11" font-weight="900">0.22回</text>
                            <text x="147" y="167" text-anchor="middle" fill="#FACC15" font-size="10" font-weight="900">条件②</text>
                            <text x="147" y="181" text-anchor="middle" fill="#FEF08A" font-size="9">L=5,Q=6</text>
                            <!-- 条件3: 0.48 -->
                            <rect x="192" y="102" width="46" height="48" rx="4" fill="#38BDF8"/>
                            <text x="215" y="95" text-anchor="middle" fill="#BAE6FD" font-size="11" font-weight="900">0.48回</text>
                            <text x="215" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件③</text>
                            <text x="215" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=10</text>

                            <!-- 右パネル：平均廃棄数 -->
                            <text x="415" y="24" text-anchor="middle" fill="#FACC15" font-size="12.5" font-weight="900">平均廃棄数（目標：4.0個未満）</text>
                            <line x1="305" y1="150" x2="538" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="305" y1="36" x2="305" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <!-- 目標ライン 4.0個 (1個=16px -> 150-64=86) -->
                            <line x1="305" y1="86" x2="538" y2="86" stroke="#FACC15" stroke-width="1.5" stroke-dasharray="5,4"/>
                            <text x="299" y="90" text-anchor="end" fill="#FACC15" font-size="10" font-weight="800">4.0</text>
                            <text x="299" y="58" text-anchor="end" fill="#94A3B8" font-size="10">6.0</text>
                            <text x="299" y="153" text-anchor="end" fill="#94A3B8" font-size="10">0</text>
                            <!-- 条件1: 2.4 -->
                            <rect x="328" y="112" width="46" height="38" rx="4" fill="#94A3B8"/>
                            <text x="351" y="106" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="900">2.4個</text>
                            <text x="351" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件①</text>
                            <text x="351" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=6</text>
                            <!-- 条件2: 3.6 -->
                            <rect x="398" y="92" width="46" height="58" rx="4" fill="#22C55E"/>
                            <text x="421" y="81" text-anchor="middle" fill="#BBF7D0" font-size="11" font-weight="900">3.6個</text>
                            <text x="421" y="167" text-anchor="middle" fill="#FACC15" font-size="10" font-weight="900">条件②</text>
                            <text x="421" y="181" text-anchor="middle" fill="#FEF08A" font-size="9">L=5,Q=6</text>
                            <!-- 条件3: 5.8 -->
                            <rect x="468" y="57" width="46" height="93" rx="4" fill="#FB923C"/>
                            <text x="491" y="51" text-anchor="middle" fill="#FED7AA" font-size="11" font-weight="900">5.8個</text>
                            <text x="491" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件③</text>
                            <text x="491" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=10</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【セ】【ソ】【タ】【チ】【ツ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q2_1',
                    label: 'ケ',
                    points: 3,
                    unit: '第5章：RDB正規化・更新時異常',
                    prompt: '改善前の非正規表（表A-1）のまま運用した場合に生じるデータベース上の問題点として最も適切なものを選べ。',
                    opts: [
                        '単価改定時に同じ商品の全注文行を書き換える必要があり、修正漏れでデータの不整合が起きる。',
                        '同じ生徒が複数回注文するたびに主キーが自動消去され、過去の注文履歴がすべて閲覧不能になる。',
                        '数値型の単価列と文字列型の商品名列を同じ表に置くと、合計金額の計算自体が常に不可能になる。',
                        '表の列数が7列を超えるとデータベースが自動的に行をランダム並べ替えし、注文IDが破損する。'
                    ],
                    ans: 0,
                    explain: '1つの表に商品名や単価が重複格納されていると、単価変更時に複数行を漏れなく更新しなければならず、1箇所でも漏れると矛盾（更新時異常）が発生する。これが第3正規化で表を分割する最大の理由。',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_2',
                    label: 'コ',
                    points: 3,
                    unit: '第5章：主キー・外部キー・表結合',
                    prompt: '図A-1の正規化後の設計について、注文表の外部キーと商品表の主キーの組合せとして正しいものを選べ。',
                    opts: [
                        '注文表の外部キーは 生徒ID と 商品ID であり、商品表の主キーは 商品ID である。',
                        '注文表の外部キーは 注文ID と 数量 であり、商品表の主キーは 商品名 である。',
                        '注文表の外部キーは 生徒氏名 と 単価 であり、商品表の主キーは 在庫数 である。',
                        '注文表の外部キーは 注文ID のみであり、商品表の主キーは 単価 と 在庫数 である。'
                    ],
                    ans: 0,
                    explain: '他表の主キーを参照して関連づける列が外部キー（FK）。注文表は生徒表の「生徒ID」と商品表の「商品ID」を外部キーとして持ち、商品を一意に識別する商品表の主キー（PK）は「商品ID」である。',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_3',
                    label: 'サ',
                    points: 3,
                    unit: '第5章：トランザクション・排他制御',
                    prompt: '表A-2のように残り在庫1個の商品へ2端末から同時に注文が来た際の二重販売を防ぐ対策として最も適切なものを選べ。',
                    opts: [
                        'あるトランザクションが在庫を更新完了するまで他からの読書きを制限する排他制御を導入する。',
                        '生徒ごとの注文画面を静的HTMLに変更し、データベースから商品表の在庫数列を削除する。',
                        '同時に複数端末からアクセスされた場合は、通信パケットをランダムに破棄して再送を禁止する。',
                        '注文表の主キーを廃止し、同じ注文IDが重複してもエラーを出さず上書き保存するよう変更する。'
                    ],
                    ans: 0,
                    explain: '複数トランザクションの同時実行による不整合（ロストアップデート）を防ぐのが排他制御（ロック）。端末Aが在庫読込み〜更新確定するまで端末Bの読書きを待たせれば、端末Bは在庫0を読み込み二重販売を防げる。',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_4',
                    label: 'シ',
                    points: 3,
                    unit: '第3章：UTF-8 可変長3バイト復号',
                    prompt: '表A-3のUTF-8 3バイト列 E6 83 85（16進）から制御ビットを除いて16ビット連結し、復元されるUnicodeコードポイントを選べ。',
                    opts: [
                        'U+60C5（取り出した16bit：0110 0000 1100 0101）',
                        'U+6835（取り出した16bit：0110 1000 0011 0101）',
                        'U+E683（取り出した16bit：1110 0110 1000 0011）',
                        'U+6385（取り出した16bit：0110 0011 1000 0101）'
                    ],
                    ans: 0,
                    explain: 'E6 = 1110 0110（下4bit: 0110）、83 = 1000 0011（下6bit: 000011）、85 = 1000 0101（下6bit: 000101）。連結すると 0110 0000 1100 0101 → 4bitずつ16進数にして U+60C5（文字「情」）！',
                    reviewApp: { title: '文字のデジタル化と脱力文字化け探偵局', url: `${GH_BASE}/joho1-ch3-mojibake/` }
                },
                {
                    id: 'q2_5',
                    label: 'ス',
                    points: 3,
                    unit: '第3章：二次元コードと情報量・誤り訂正',
                    prompt: '受取確認に1次元バーコードではなく二次元コード（QRコード）を採用する情報処理上の利点として最も適切なものを選べ。',
                    opts: [
                        '縦横の2方向に情報を配置でき、一部が汚れてもデータを復元できる誤り訂正機能を備えている。',
                        '光の反射を使わず無線電波で自動送信されるため、カメラをかざさずに注文番号を読み取れる。',
                        '情報を常に非可逆圧縮して格納するため、文字数がどれだけ増えても画像のマス目数は増えない。',
                        '公開鍵暗号を内蔵しているため、専用の復号鍵を持たない一般のスマートフォンでは一切読めない。'
                    ],
                    ans: 0,
                    explain: '二次元コードは縦横2次元に白黒セルを並べるため情報密度が圧倒的に高く（1次元バーコードの数十〜数百倍）、さらにリード・ソロモン符号による誤り訂正機能により一部が破損しても復元できる。',
                    reviewApp: { title: '7セグメントLED電光修理工房', url: `${GH_BASE}/joho1-ch3-7seg-repair/` }
                },
                {
                    id: 'q2_6',
                    label: 'セ',
                    points: 3,
                    unit: '第6章：確率的モデル・期待値',
                    prompt: '第2問Bの注文数 D（確率 0.3で2個、0.4で4個、0.3で6個）の1時間あたり期待値と、モデルの分類の組合せを選べ。',
                    opts: [
                        '注文数の期待値は 4.0 個であり、乱数を用いる確率的モデルに分類される。',
                        '注文数の期待値は 3.6 個であり、結果が一意に定まる確定的モデルに分類される。',
                        '注文数の期待値は 4.5 個であり、微分方程式のみで表す連続モデルに分類される。',
                        '注文数の期待値は 4.0 個であり、乱数を使わない確定的モデルに分類される。'
                    ],
                    ans: 0,
                    explain: '期待値 = 2×0.3 + 4×0.4 + 6×0.3 = 0.6 + 1.6 + 1.8 = 4.0 個。乱数により実行ごとに結果が変動するモデルを「確率的モデル」と呼ぶ。',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                },
                {
                    id: 'q2_7',
                    label: 'ソ',
                    points: 3,
                    unit: '第6章：シミュレーション手計算トレース',
                    prompt: '表B-1（L = 3, Q = 6、乱数列 r = [8, 5, 1, 9, 4]）の空欄に入る「4時間目の不足数」と「5時間目終了後の最終在庫（廃棄数）」の組合せを選べ。',
                    opts: [
                        '4時間目の不足数は 2 個、5時間目終了後の廃棄数は 2 個',
                        '4時間目の不足数は 0 個、5時間目終了後の廃棄数は 4 個',
                        '4時間目の不足数は 2 個、5時間目終了後の廃棄数は 8 個',
                        '4時間目の不足数は 4 個、5時間目終了後の廃棄数は 0 個'
                    ],
                    ans: 0,
                    explain: '4時間目は開始在庫4に対して r=9(D=6) のため不足数は 6−4 = 2個、販売後在庫0(<=3)なので +6 補充され5時間目開始在庫は6。5時間目は r=4(D=4) のため終了時在庫は 6−4 = 2個（最終終了のため補充なし→廃棄2個）！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_8',
                    label: 'タ',
                    points: 3,
                    unit: '第6章：対照実験（要因切り分け）',
                    prompt: '図B-1の結果から「発注基準 L を 3 から 5 に引き上げたこと単独の効果」を調べるために比較すべき条件の組として正しいものを選べ。',
                    opts: [
                        '補充量 Q = 6 を共通に固定した「条件①と条件②」を比較する。',
                        '発注基準 L = 3 を共通に固定した「条件①と条件③」を比較する。',
                        'L も Q も互いに異なる「条件②と条件③」のみを直接比較する。',
                        'L と Q の両方を同時に増やした新条件と「条件①」を比較する。'
                    ],
                    ans: 0,
                    explain: '複数パラメータの影響を切り分ける対照実験では、調べたい要因（L）だけを変化させ、他の要因（Q）を固定する。条件①(L=3,Q=6)と条件②(L=5,Q=6)の比較が正解！',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                },
                {
                    id: 'q2_9',
                    label: 'チ',
                    points: 3,
                    unit: '第6章：シミュレーション結果の意思決定',
                    prompt: '図B-1の100回試行結果に基づき、「平均廃棄数を 4.0 個未満に抑えつつ、平均品切れ回数を最小にする」最適条件の判断を選べ。',
                    opts: [
                        '条件②（L=5, Q=6）は補充を早めることで、廃棄を4個未満に抑えつつ品切れを最小化できる。',
                        '条件③（L=3, Q=10）は1回の補充量が多く、廃棄と品切れの両方を3条件中で最小化できる。',
                        '条件①（L=3, Q=6）は品切れ回数が最も少なく、廃棄数も目標を大きく上回るため不採用となる。',
                        '条件②と条件③はいずれも平均廃棄数が4.0個を超えるため、条件①しか目標を満たせない。'
                    ],
                    ans: 0,
                    explain: '目標（廃棄<4.0個）を満たすのは条件①(廃棄2.4, 品切れ0.85)と条件②(廃棄3.6, 品切れ0.22)。条件③は廃棄5.8個でNG。よって品切れを0.22回まで減らせる条件②が最適！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_10',
                    label: 'ツ',
                    points: 3,
                    unit: '第6章：大数の法則とモデルの限界',
                    prompt: '試行回数を10回から1,000回へ増やしたときの統計的性質と、現実の学園祭運用に向けた留意点として最も適切なものを選べ。',
                    opts: [
                        '試行回数を増やすと平均値のばらつきは安定するが、天候急変などモデル外の要因は反映されない。',
                        '試行回数を増やせば確率的モデルの乱数誤差だけでなく、天候や行列などの未知要因も自動予測できる。',
                        '試行回数を増やすほど平均値は毎回大きく上下に振れるようになるため、10回程度で止めるのが望ましい。',
                        '100回試行で平均品切れが0.22回であれば、当日の本番営業では品切れが絶対に発生しないことが保証される。'
                    ],
                    ans: 0,
                    explain: '大数の法則により試行回数を増やすほど推定平均の精度は安定するが、そもそもモデルに組み込んでいない外的要因（雨天・周辺イベント等）は反映されない点に注意が必要。',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                }
            ]
        },

        // ====================================================================
        // 第3問（25点・DNCLプログラミング・8空欄・動的トレースモーダル付き！）
        // ====================================================================
        {
            id: 'sec3',
            number: 3,
            routeGroup: 'sec3',
            routeLabel: 'ルートA',
            shortTitle: '第3問A',
            title: '第3問A プログラミング（DNCL関数・配列シフト・breakバグ・2次元配列画像処理）',
            scoreTotal: 25,
            targetMinutes: 17,
            castName: 'チルペンギン技師 ＆ たこ焼きプログラマ',
            castQuote: '「2027本試験ド本命の『配列引数関数＋break抜けバグ＋2次元配列3×3複製フィルタ』全部盛りだペン！採点後はステップトレース表で動きも完全可視化できるぞ！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第3問（配点 25点 / 目安17分）：脱力ロボ自販機 ＆ ミニ液晶フィルタ</span>
                    <p><strong>チルペンギン</strong>と<strong>たこ焼き</strong>は、学園祭用の自動販売機（FIFO商品レーン）と、正面に搭載した <code>5×5</code> モノクロ液晶パネルのぼかしフィルタをDNCLで開発している。配列の添字はすべて <code>0</code> から始まるものとする。</p>
                </div>

                <div class="sub-block">
                    <h4>問1・問2　配列を引数にとる関数（先頭取り出し・前詰めシフト・補充とバグ検証）</h4>
                    <p>自販機の1レーンを長さ5の1次元配列 <code>Lane</code>（添字 <code>0〜4</code>）で表す。<code>Lane[0]</code> が最前列（次に排出される商品）、空き枠は <code>0</code> を格納する。初期状態は <code>Lane = [101, 102, 103, 0, 0]</code> とする。</p>

                    <div class="svg-frame">
                        <div class="fig-cap">図3-1：自販機レーン配列 <code>Lane</code> の前詰めシフト動作</div>
                        <svg viewBox="0 0 540 132" class="exam-svg" aria-label="配列前詰めシフト図">
                            <rect x="2" y="2" width="536" height="128" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <text x="16" y="28" fill="#94A3B8" font-size="11" font-weight="800">実行前 Lane:</text>
                            <g transform="translate(115, 10)">
                                <rect x="0" y="0" width="76" height="32" rx="5" fill="#F43F5E"/><text x="38" y="21" text-anchor="middle" fill="#FFF" font-size="13" font-weight="900">[0] 101</text>
                                <rect x="82" y="0" width="76" height="32" rx="5" fill="#0284C7"/><text x="120" y="21" text-anchor="middle" fill="#FFF" font-size="13" font-weight="900">[1] 102</text>
                                <rect x="164" y="0" width="76" height="32" rx="5" fill="#0284C7"/><text x="202" y="21" text-anchor="middle" fill="#FFF" font-size="13" font-weight="900">[2] 103</text>
                                <rect x="246" y="0" width="76" height="32" rx="5" fill="#1E293B" stroke="#64748B"/><text x="284" y="21" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">[3] 0</text>
                                <rect x="328" y="0" width="76" height="32" rx="5" fill="#1E293B" stroke="#64748B"/><text x="366" y="21" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">[4] 0</text>
                            </g>
                            <!-- 左シフト矢印 -->
                            <text x="275" y="64" text-anchor="middle" fill="#FACC15" font-size="11.5" font-weight="900">▼ toridashi(Lane)：s = 101 を取り出し、全要素を左へ1つ詰めて末尾に 0</text>
                            <text x="16" y="100" fill="#A3E635" font-size="11" font-weight="800">実行後 Lane:</text>
                            <g transform="translate(115, 80)">
                                <rect x="0" y="0" width="76" height="32" rx="5" fill="#16A34A"/><text x="38" y="21" text-anchor="middle" fill="#FFF" font-size="13" font-weight="900">[0] 102</text>
                                <rect x="82" y="0" width="76" height="32" rx="5" fill="#16A34A"/><text x="120" y="21" text-anchor="middle" fill="#FFF" font-size="13" font-weight="900">[1] 103</text>
                                <rect x="164" y="0" width="76" height="32" rx="5" fill="#1E293B" stroke="#64748B"/><text x="202" y="21" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">[2] 0</text>
                                <rect x="246" y="0" width="76" height="32" rx="5" fill="#1E293B" stroke="#64748B"/><text x="284" y="21" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">[3] 0</text>
                                <rect x="328" y="0" width="76" height="32" rx="5" fill="#1E293B" stroke="#FACC15" stroke-dasharray="4,2"/><text x="366" y="21" text-anchor="middle" fill="#FACC15" font-size="13" font-weight="900">[4] 0</text>
                            </g>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム1：先頭取り出し関数 <code>toridashi</code> と 1本補充関数 <code>hoju</code>（DNCL）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 toridashi(L) を定義する：
<span class="ln">02</span>   n = 要素数(L)
<span class="ln">03</span>   s = L[0]
<span class="ln">04</span>   i を 0 から <span class="blank-chip">【 テ 】</span> まで 1 ずつ増やしながら繰り返す：
<span class="ln">05</span>     L[i] = <span class="blank-chip">【 ト 】</span>
<span class="ln">06</span>   L[n - 1] = 0
<span class="ln">07</span>   s を返す
<span class="ln">08</span>
<span class="ln">09</span> 関数 hoju(L, code) を定義する：
<span class="ln">10</span>   n = 要素数(L)
<span class="ln">11</span>   ireta = 0
<span class="ln">12</span>   i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">13</span>     もし <span class="blank-chip">【 ナ 】</span> ならば：
<span class="ln">14</span>       L[i] = code
<span class="ln">15</span>       ireta = 1
<span class="ln">16</span>       <span class="blank-chip">【 ニ 】</span>
<span class="ln">17</span>   ireta を返す</pre>
                    </div>
                    <p>※ 関数 <code>hoju(L, code)</code> は配列 <code>L</code> の先頭から空き枠（<code>0</code>）を探し、<strong>最初に見つかった1枠だけに</strong>商品番号 <code>code</code> を入れて <code>1</code> を返す（空きがなければ <code>0</code> を返す）仕様である。</p>
                    <p class="exam-q-ref">→ 右側の <strong>【テ】【ト】【ナ】【ニ】【ヌ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　2次元配列 5×5 ミニ液晶の 3×3 ぼかしフィルタ</h4>
                    <p>次に、正面の <code>5×5</code> 液晶（<code>tate = 5, yoko = 5</code>）の明るさデータ <code>G[i][j]</code> に対し、<strong>端の16画素を除いた内側9画素</strong>について、自分自身と周囲8画素（計9画素）の平均値（整数商：切り捨て）へ置き換えるぼかしフィルタを作成する。</p>

                    <div class="svg-frame">
                        <div class="fig-cap">図3-2：5×5 液晶データ <code>G</code>（灰色＝端の除外16画素、青枠＝処理対象9画素、金枠＝中心 (2,2) の3×3）</div>
                        <svg viewBox="0 0 460 212" class="exam-svg" aria-label="5x5 2次元配列データ図">
                            <rect x="2" y="2" width="456" height="208" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 列インデックス -->
                            <text x="95" y="24" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="800">j=0</text>
                            <text x="155" y="24" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">j=1</text>
                            <text x="215" y="24" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">j=2</text>
                            <text x="275" y="24" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">j=3</text>
                            <text x="335" y="24" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="800">j=4</text>
                            <!-- 行インデックス -->
                            <text x="48" y="54" text-anchor="end" fill="#94A3B8" font-size="11" font-weight="800">i=0</text>
                            <text x="48" y="88" text-anchor="end" fill="#38BDF8" font-size="11" font-weight="900">i=1</text>
                            <text x="48" y="122" text-anchor="end" fill="#38BDF8" font-size="11" font-weight="900">i=2</text>
                            <text x="48" y="156" text-anchor="end" fill="#38BDF8" font-size="11" font-weight="900">i=3</text>
                            <text x="48" y="190" text-anchor="end" fill="#94A3B8" font-size="11" font-weight="800">i=4</text>
                            <!-- Row 0 -->
                            <g fill="#1E293B" stroke="#475569">
                                <rect x="68" y="34" width="54" height="30"/><rect x="128" y="34" width="54" height="30"/><rect x="188" y="34" width="54" height="30"/><rect x="248" y="34" width="54" height="30"/><rect x="308" y="34" width="54" height="30"/>
                            </g>
                            <g fill="#94A3B8" font-size="12" font-weight="800" text-anchor="middle">
                                <text x="95" y="54">0</text><text x="155" y="54">0</text><text x="215" y="54">0</text><text x="275" y="54">0</text><text x="335" y="54">0</text>
                            </g>
                            <!-- Row 1 -->
                            <rect x="68" y="68" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <rect x="128" y="68" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="188" y="68" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="248" y="68" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="308" y="68" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <g font-size="13" font-weight="900" text-anchor="middle">
                                <text x="95" y="88" fill="#94A3B8">0</text><text x="155" y="88" fill="#FEF08A">18</text><text x="215" y="88" fill="#E0F2FE">9</text><text x="275" y="88" fill="#E0F2FE">0</text><text x="335" y="88" fill="#94A3B8">0</text>
                            </g>
                            <!-- Row 2 -->
                            <rect x="68" y="102" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <rect x="128" y="102" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="188" y="102" width="54" height="30" fill="#92400E" stroke="#FACC15" stroke-width="2.5"/>
                            <rect x="248" y="102" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="308" y="102" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <g font-size="13" font-weight="900" text-anchor="middle">
                                <text x="95" y="122" fill="#94A3B8">0</text><text x="155" y="122" fill="#E0F2FE">9</text><text x="215" y="122" fill="#FEF08A">36</text><text x="275" y="122" fill="#E0F2FE">9</text><text x="335" y="122" fill="#94A3B8">0</text>
                            </g>
                            <!-- Row 3 -->
                            <rect x="68" y="136" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <rect x="128" y="136" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="188" y="136" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="248" y="136" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="308" y="136" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <g font-size="13" font-weight="900" text-anchor="middle">
                                <text x="95" y="156" fill="#94A3B8">0</text><text x="155" y="156" fill="#E0F2FE">0</text><text x="215" y="156" fill="#E0F2FE">9</text><text x="275" y="156" fill="#FEF08A">18</text><text x="335" y="156" fill="#94A3B8">0</text>
                            </g>
                            <!-- Row 4 -->
                            <g fill="#1E293B" stroke="#475569">
                                <rect x="68" y="170" width="54" height="30"/><rect x="128" y="170" width="54" height="30"/><rect x="188" y="170" width="54" height="30"/><rect x="248" y="170" width="54" height="30"/><rect x="308" y="170" width="54" height="30"/>
                            </g>
                            <g fill="#94A3B8" font-size="12" font-weight="800" text-anchor="middle">
                                <text x="95" y="190">0</text><text x="155" y="190">0</text><text x="215" y="190">0</text><text x="275" y="190">0</text><text x="335" y="190">0</text>
                            </g>
                            <!-- 凡例 -->
                            <text x="412" y="76" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">内側 3×3</text>
                            <text x="412" y="92" text-anchor="middle" fill="#94A3B8" font-size="10">1..tate-2</text>
                            <text x="412" y="122" text-anchor="middle" fill="#FACC15" font-size="11" font-weight="900">中心(2,2)</text>
                            <text x="412" y="138" text-anchor="middle" fill="#FEF08A" font-size="10">周囲9画素</text>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム2：2次元配列 3×3 ぼかしフィルタ（DNCL）</div>
<pre class="dncl-code"><span class="ln">01</span> Copy = G をそのまま複製した2次元配列
<span class="ln">02</span> i を <span class="blank-chip">【 ネ 】</span> まで 1 ずつ増やしながら繰り返す：
<span class="ln">03</span>   j を 1 から yoko - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">04</span>     wa = 0
<span class="ln">05</span>     dy を -1 から 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">06</span>       dx を -1 から 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">07</span>         wa = wa + <span class="blank-chip">【 ノ 】</span>
<span class="ln">08</span>     Copy[i][j] = wa ÷ 9   # 整数商（切り捨て）
<span class="ln">09</span> G = Copy</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【ネ】【ノ】【ハ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q3_1',
                    label: 'テ',
                    points: 3,
                    unit: '第4章：配列前詰めシフト境界条件',
                    prompt: 'プログラム1の 04 行目【テ】に入る繰り返しの上限式として正しいものを選べ。',
                    opts: [
                        'n - 2',
                        'n - 1',
                        'n',
                        'n - 3'
                    ],
                    ans: 0,
                    explain: 'L[i] = L[i + 1] を実行するため、i = n - 1 まで回すと L[n] にアクセスして配列範囲外エラーとなる。要素数 n=5 のとき i = 0, 1, 2, 3（つまり n - 2 = 3 まで）で 4 回シフトし、最後に L[4] = 0 を代入するのが正解！',
                    reviewApp: { title: '関数マトリョーシカの遺言（関数とスコープ）', url: `${GH_BASE}/joho1-ch4-matryoshka/` }
                },
                {
                    id: 'q3_2',
                    label: 'ト',
                    points: 3,
                    unit: '第4章：1次元配列の添字操作',
                    prompt: 'プログラム1の 05 行目【ト】に入る右辺の式として正しいものを選べ。',
                    opts: [
                        'L[i + 1]',
                        'L[i - 1]',
                        'L[n - 1 - i]',
                        'L[i] + 1'
                    ],
                    ans: 0,
                    explain: '先頭側へ1つ詰めるため、現在の枠 L[i] に1つ後ろの要素 L[i + 1] をコピーする。L[i] + 1 は「商品番号に1を足す」全く別の意味なので要注意！',
                    reviewApp: { title: 'ねこ宅配・配列パニック（配列演習）', url: `${GH_BASE}/joho1-ch4-array-panic/` }
                },
                {
                    id: 'q3_3',
                    label: 'ナ',
                    points: 3,
                    unit: '第4章：配列の線形探索条件',
                    prompt: 'プログラム1の 13 行目【ナ】に入る「空き枠を判定する条件式」として正しいものを選べ。',
                    opts: [
                        'L[i] == 0',
                        'L[i] != 0',
                        'L[i] == code',
                        'i == 0'
                    ],
                    ans: 0,
                    explain: '空き枠は 0 で表されているため、L[i] == 0 になった最初の位置へ新しい商品 code を代入する。',
                    reviewApp: { title: '関数マトリョーシカの遺言（関数とスコープ）', url: `${GH_BASE}/joho1-ch4-matryoshka/` }
                },
                {
                    id: 'q3_4',
                    label: 'ニ',
                    points: 3,
                    unit: '第4章：繰り返し制御（break）',
                    prompt: 'プログラム1の 16 行目【ニ】に入る処理として正しいものを選べ。',
                    opts: [
                        '繰り返しを抜ける',
                        'i = i - 1',
                        'ireta = 0',
                        'L[n - 1] = code'
                    ],
                    ans: 0,
                    explain: '最初に見つかった空き枠に「1本だけ」補充してループを打ち切る必要があるため、「繰り返しを抜ける（break）」を入れる。',
                    reviewApp: { title: 'ループ・オブ・ザ・デッド（条件反復＆break）', url: `${GH_BASE}/joho1-ch4-zombie-loop/` }
                },
                {
                    id: 'q3_5',
                    label: 'ヌ',
                    points: 3,
                    unit: '第4章：break抜けバグの挙動トレース',
                    prompt: 'もし 16 行目【ニ】を書き忘れたまま、Lane = [102, 103, 0, 0, 0] に対して hoju(Lane, 205) を1回実行した場合、実行直後の Lane の内容として正しいものを選べ。',
                    opts: [
                        '[102, 103, 205, 205, 205]',
                        '[102, 103, 205, 0, 0]',
                        '[205, 205, 205, 205, 205]',
                        '[102, 103, 0, 0, 205]'
                    ],
                    ans: 0,
                    explain: '「繰り返しを抜ける」がないと、i=2 で L[2]=205 にした後もループが続行し、i=3(L[3]==0) と i=4(L[4]==0) も条件を満たしてすべて 205 で埋まってしまう！これが2026進研模試で問われた典型的なバグ挙動トレースだ。',
                    reviewApp: { title: '関数マトリョーシカの遺言（関数とスコープ）', url: `${GH_BASE}/joho1-ch4-matryoshka/` }
                },
                {
                    id: 'q3_6',
                    label: 'ネ',
                    points: 3,
                    unit: '第4章：2次元配列の境界除外ループ',
                    prompt: 'プログラム2の 02 行目【ネ】に入る「端の行を除外する繰り返し範囲」として正しいものを選べ。',
                    opts: [
                        '1 から tate - 2',
                        '0 から tate - 1',
                        '1 から tate - 1',
                        '0 から tate - 2'
                    ],
                    ans: 0,
                    explain: '行 0 の上側(dy=-1)と行 tate-1 の下側(dy=+1)は配列外になるため、内側の行 1 から tate - 2 までを走査する。列 j の範囲「1 から yoko - 2」と対称になっている点も大きなヒント！',
                    reviewApp: { title: '二重ループ回転寿司（2次元配列と二重ループ）', url: `${GH_BASE}/joho1-ch4-sushi-2d/` }
                },
                {
                    id: 'q3_7',
                    label: 'ノ',
                    points: 4,
                    unit: '第4章：2次元配列の近傍参照（4重ループ）',
                    prompt: 'プログラム2の 07 行目【ノ】に入る加算対象の要素として正しいものを選べ。',
                    opts: [
                        'G[i + dy][j + dx]',
                        'Copy[i + dy][j + dx]',
                        'G[dy][dx]',
                        'G[i + dx][j + dy]'
                    ],
                    ans: 0,
                    explain: '常にぼかし前の元画像 G から、現在位置 (i, j) に対して縦オフセット dy(-1..1)・横オフセット dx(-1..1) だけずらした G[i + dy][j + dx] を加算する。Copy を参照すると直前に書き換えた画素値が混ざってしまう！',
                    reviewApp: { title: '二重ループ回転寿司（2次元配列と二重ループ）', url: `${GH_BASE}/joho1-ch4-sushi-2d/` }
                },
                {
                    id: 'q3_8',
                    label: 'ハ',
                    points: 3,
                    unit: '第4章：複製配列の必要性 ＆ 3×3平均検算',
                    prompt: '図3-2のデータにプログラム2を正しく実行したときの Copy[2][2] の値と、複製配列 Copy を使う理由の組合せとして正しいものを選べ。',
                    opts: [
                        'Copy[2][2] = 12 ／ 元配列Gを直接更新すると、後続画素の計算に更新後の値が混入するのを防ぐため',
                        'Copy[2][2] = 18 ／ 元配列Gは読み取り専用であり、DNCLでは2次元配列の要素を直接変更できないため',
                        'Copy[2][2] = 12 ／ 端の16画素もすべて0に強制初期化して画像サイズを3×3へ縮小させるため',
                        'Copy[2][2] = 15 ／ 合計値waを9で割る際に小数点以下を四捨五入ではなく切り上げ処理するため'
                    ],
                    ans: 0,
                    explain: '(2,2)の周囲3×3は [18,9,0 / 9,36,9 / 0,9,18] → 合計 27+54+27 = 108 → 108 ÷ 9 = 12！もし Copy を使わず G[i][j] を直接書き換えると、(1,1)や(1,2)の更新後の値が(2,2)の計算に混ざり結果がズレてしまう。',
                    reviewApp: { title: '二重ループ回転寿司（2次元配列と二重ループ）', url: `${GH_BASE}/joho1-ch4-sushi-2d/` }
                }
            ],

            // 第3問 復習用：動的ステップトレース表データ（モード3種切替対応）
            traceScenarios: [
                {
                    id: 'tr_shift',
                    title: '① toridashi(Lane) 前詰めシフト',
                    desc: '初期 Lane = [101, 102, 103, 0, 0] から先頭を取り出し、i = 0〜3 まで左シフトする全ステップ。',
                    cols: ['ステップ', '実行行', 'i', 's', '配列 Lane の状態', 'ポイント'],
                    rows: [
                        ['Step 0', '開始', '-', '-', '[101, 102, 103, 0, 0]', 'n = 5。先頭[0]が次に出る商品'],
                        ['Step 1', '03行目', '-', '101', '[101, 102, 103, 0, 0]', 's = L[0] で101を退避'],
                        ['Step 2', '05行目', '0', '101', '[102, 102, 103, 0, 0]', 'L[0] = L[1]（102を前へ）'],
                        ['Step 3', '05行目', '1', '101', '[102, 103, 103, 0, 0]', 'L[1] = L[2]（103を前へ）'],
                        ['Step 4', '05行目', '2', '101', '[102, 103, 0, 0, 0]', 'L[2] = L[3]（0を前へ）'],
                        ['Step 5', '05行目', '3 (n-2)', '101', '[102, 103, 0, 0, 0]', 'L[3] = L[4]。ここでループ終了！'],
                        ['Step 6', '06-07行目', '-', '101', '[102, 103, 0, 0, 0]', 'L[4]=0 を確定し、s=101 を返す']
                    ]
                },
                {
                    id: 'tr_bug',
                    title: '② hoju(Lane, 205) break抜けバグ比較',
                    desc: 'Lane = [102, 103, 0, 0, 0] に対し、16行目の「繰り返しを抜ける」を書き忘れた場合の暴走トレース！',
                    cols: ['ステップ', 'i', 'L[i]==0?', '正常版 Lane', 'break抜けバグ版 Lane', '何が起きた？'],
                    rows: [
                        ['Step 0', '-', '-', '[102, 103, 0, 0, 0]', '[102, 103, 0, 0, 0]', '補充開始（code = 205）'],
                        ['Step 1', '0', '偽 (102)', '[102, 103, 0, 0, 0]', '[102, 103, 0, 0, 0]', '空きではないのでスキップ'],
                        ['Step 2', '1', '偽 (103)', '[102, 103, 0, 0, 0]', '[102, 103, 0, 0, 0]', '空きではないのでスキップ'],
                        ['Step 3', '2', '真 (0)', '[102, 103, 205, 0, 0]', '[102, 103, 205, 0, 0]', '正常版はここで break 終了！'],
                        ['Step 4', '3', '真 (0)', '（終了済み）', '[102, 103, 205, 205, 0]', 'バグ版は止まらず[3]も上書き！'],
                        ['Step 5', '4', '真 (0)', '（終了済み）', '[102, 103, 205, 205, 205]', '空き枠すべてが205で満杯に暴走！']
                    ]
                },
                {
                    id: 'tr_2d',
                    title: '③ 3×3ぼかしフィルタ（Copy vs 直接上書き）',
                    desc: '図3-2の5×5データで、(1,1)→(1,2)→(2,1)→(2,2) を走査したとき、Copy分離と直接上書きで値がズレる瞬間！',
                    cols: ['処理画素(i,j)', '正常版 wa（G参照）', '正常版 Copy[i][j]', '直接上書き版 wa', '直接上書き版 G[i][j]', '差分の理由'],
                    rows: [
                        ['(1, 1)', '0+0+0+0+18+9+0+9+36 = 72', '72 ÷ 9 = 8', '72', '8', '最初なのでまだ一致'],
                        ['(1, 2)', '0+0+0+18+9+0+9+36+9 = 81', '81 ÷ 9 = 9', '71（18→8に変化済）', '71 ÷ 9 = 7（ズレ!）', '左隣(1,1)の上書き影響が混入'],
                        ['(2, 1)', '0+18+9+0+9+36+0+0+9 = 81', '81 ÷ 9 = 9', '69（18→8, 9→7）', '69 ÷ 9 = 7（ズレ!）', '上の2画素の更新値が混入'],
                        ['(2, 2)', '18+9+0+9+36+9+0+9+18 = 108', '108 ÷ 9 = 12', '94（8,7,7が混入）', '94 ÷ 9 = 10（ズレ!）', '本来の12から2も誤差発生！']
                    ]
                }
            ]
        },

        // ====================================================================
        // 第3問B（25点・別ルート特訓：バブルソート早期終了改良 × 二分探索・8空欄）
        // ====================================================================
        {
            id: 'sec3b',
            number: 3,
            routeGroup: 'sec3',
            routeLabel: 'ルートB',
            shortTitle: '第3問B',
            title: '第3問B プログラミング（バブルソート早期終了改良 × 二分探索＆無限ループ検証）',
            scoreTotal: 25,
            targetMinutes: 17,
            castName: '二分カラテおにぎり師範 ＆ バブル相撲柴犬',
            castQuote: '「教科書4章の超ど真ん中なのに本試験2年連続未出題の大穴『バブルソート改良×二分探索』だワン！+1忘れ無限ループの罠も見抜くぞ！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第3問B（配点 25点 / 目安17分）：景品コード整列（バブル改良）＆ 高速二分探索</span>
                    <p><strong>おにぎり師範</strong>と<strong>柴犬力士</strong>は、学園祭スタンプラリーの景品ID配列 <code>Code</code> を、まず<strong>早期終了フラグ付きバブルソート</strong>で昇順に整列し、その後<strong>二分探索</strong>で目的の景品IDを高速検索するDNCLプログラムを設計している。配列の添字は <code>0</code> 始まりとする。</p>
                </div>

                <div class="sub-block">
                    <h4>問1・問2　バブルソートの交換有無フラグ改良（処理回数削減）</h4>
                    <p>要素数 <code>n = 5</code> のほぼ整列済み配列 <code>Code = [12, 25, 18, 34, 49]</code> を昇順に並べ替える。標準のバブルソートでは比較回数が常に <code>4 + 3 + 2 + 1 = 10回</code> かかるが、プログラム1のように1パス中に1回も交換が起きなければ整列完了とみなして打ち切る改良を加えた（<strong>図3B-1</strong>）。</p>

                    <div class="svg-frame">
                        <div class="fig-cap">図3B-1：<code>Code = [12, 25, 18, 34, 49]</code> に対する改良版バブルソートのパス推移</div>
                        <svg viewBox="0 0 540 132" class="exam-svg" aria-label="改良版バブルソートパス推移図">
                            <rect x="2" y="2" width="536" height="128" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 初期 -->
                            <text x="14" y="26" fill="#94A3B8" font-size="11" font-weight="800">初期 (n=5):</text>
                            <g transform="translate(116, 10)">
                                <rect x="0" y="0" width="58" height="24" rx="4" fill="#1E293B" stroke="#64748B"/><text x="29" y="16" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">12</text>
                                <rect x="64" y="0" width="58" height="24" rx="4" fill="#F43F5E"/><text x="93" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">25</text>
                                <rect x="128" y="0" width="58" height="24" rx="4" fill="#F43F5E"/><text x="157" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">18</text>
                                <rect x="192" y="0" width="58" height="24" rx="4" fill="#1E293B" stroke="#64748B"/><text x="221" y="16" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">34</text>
                                <rect x="256" y="0" width="58" height="24" rx="4" fill="#1E293B" stroke="#64748B"/><text x="285" y="16" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">49</text>
                            </g>
                            <text x="434" y="26" fill="#FDA4AF" font-size="10" font-weight="800">25&gt;18 だけ逆転</text>
                            <!-- パス1 -->
                            <text x="14" y="64" fill="#38BDF8" font-size="11" font-weight="900">パス1 (i=0):</text>
                            <g transform="translate(116, 48)">
                                <rect x="0" y="0" width="58" height="24" rx="4" fill="#0C4A6E" stroke="#38BDF8"/><text x="29" y="16" text-anchor="middle" fill="#E0F2FE" font-size="12" font-weight="800">12</text>
                                <rect x="64" y="0" width="58" height="24" rx="4" fill="#16A34A"/><text x="93" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">18</text>
                                <rect x="128" y="0" width="58" height="24" rx="4" fill="#16A34A"/><text x="157" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">25</text>
                                <rect x="192" y="0" width="58" height="24" rx="4" fill="#0C4A6E" stroke="#38BDF8"/><text x="221" y="16" text-anchor="middle" fill="#E0F2FE" font-size="12" font-weight="800">34</text>
                                <rect x="256" y="0" width="58" height="24" rx="4" fill="#14532D" stroke="#22C55E"/><text x="285" y="16" text-anchor="middle" fill="#86EFAC" font-size="12" font-weight="900">49確</text>
                            </g>
                            <text x="434" y="64" fill="#FEF08A" font-size="10" font-weight="800">4回比較(交換あり)</text>
                            <!-- パス2 -->
                            <text x="14" y="102" fill="#A3E635" font-size="11" font-weight="900">パス2 (i=1):</text>
                            <g transform="translate(116, 86)">
                                <rect x="0" y="0" width="58" height="24" rx="4" fill="#14532D" stroke="#22C55E"/><text x="29" y="16" text-anchor="middle" fill="#DCFCE7" font-size="12" font-weight="900">12</text>
                                <rect x="64" y="0" width="58" height="24" rx="4" fill="#14532D" stroke="#22C55E"/><text x="93" y="16" text-anchor="middle" fill="#DCFCE7" font-size="12" font-weight="900">18</text>
                                <rect x="128" y="0" width="58" height="24" rx="4" fill="#14532D" stroke="#22C55E"/><text x="157" y="16" text-anchor="middle" fill="#DCFCE7" font-size="12" font-weight="900">25</text>
                                <rect x="192" y="0" width="58" height="24" rx="4" fill="#14532D" stroke="#22C55E"/><text x="221" y="16" text-anchor="middle" fill="#DCFCE7" font-size="12" font-weight="900">34確</text>
                                <rect x="256" y="0" width="58" height="24" rx="4" fill="#14532D" stroke="#22C55E"/><text x="285" y="16" text-anchor="middle" fill="#86EFAC" font-size="12" font-weight="900">49確</text>
                            </g>
                            <text x="434" y="102" fill="#86EFAC" font-size="10" font-weight="900">3回比較→早期終了!</text>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム1：早期終了フラグ付きバブルソート（DNCL）</div>
<pre class="dncl-code"><span class="ln">01</span> n = 要素数(Code)
<span class="ln">02</span> i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">03</span>   changed = 0
<span class="ln">04</span>   j を 0 から <span class="blank-chip">【 テ 】</span> まで 1 ずつ増やしながら繰り返す：
<span class="ln">05</span>     もし Code[j] &gt; Code[j + 1] ならば：
<span class="ln">06</span>       tmp = Code[j]
<span class="ln">07</span>       Code[j] = Code[j + 1]
<span class="ln">08</span>       Code[j + 1] = tmp
<span class="ln">09</span>       changed = <span class="blank-chip">【 ト 】</span>
<span class="ln">10</span>   もし <span class="blank-chip">【 ナ 】</span> ならば：
<span class="ln">11</span>     繰り返しを抜ける</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【テ】【ト】【ナ】【ニ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　昇順配列への二分探索 ＆ <code>+1</code> 忘れ無限ループバグ検証</h4>
                    <p>次に、昇順に整列済みの8要素配列 <code>A = [12, 18, 25, 34, 49, 60, 72, 88]</code>（添字 <code>0〜7</code>）から目的の値 <code>key</code> の位置を探す<strong>二分探索</strong>（プログラム2）を実行する（<strong>図3B-2</strong>）。</p>

                    <div class="svg-frame">
                        <div class="fig-cap">図3B-2：昇順配列 <code>A</code>（添字 0〜7）に対する <code>key = 72</code> の二分探索絞り込み</div>
                        <svg viewBox="0 0 540 124" class="exam-svg" aria-label="二分探索の絞り込み図">
                            <rect x="2" y="2" width="536" height="120" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- インデックスと値 -->
                            <g font-size="10" fill="#94A3B8" text-anchor="middle" font-weight="800">
                                <text x="54" y="20">[0]</text><text x="116" y="20">[1]</text><text x="178" y="20">[2]</text><text x="240" y="20">[3]</text>
                                <text x="302" y="20">[4]</text><text x="364" y="20">[5]</text><text x="426" y="20">[6]</text><text x="488" y="20">[7]</text>
                            </g>
                            <g transform="translate(26, 26)">
                                <rect x="0" y="0" width="56" height="28" rx="4" fill="#1E293B" stroke="#475569"/><text x="28" y="18" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="800">12</text>
                                <rect x="62" y="0" width="56" height="28" rx="4" fill="#1E293B" stroke="#475569"/><text x="90" y="18" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="800">18</text>
                                <rect x="124" y="0" width="56" height="28" rx="4" fill="#1E293B" stroke="#475569"/><text x="152" y="18" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="800">25</text>
                                <rect x="186" y="0" width="56" height="28" rx="4" fill="#0C4A6E" stroke="#38BDF8" stroke-width="2"/><text x="214" y="18" text-anchor="middle" fill="#38BDF8" font-size="12" font-weight="900">34①</text>
                                <rect x="248" y="0" width="56" height="28" rx="4" fill="#1E293B" stroke="#64748B"/><text x="276" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">49</text>
                                <rect x="310" y="0" width="56" height="28" rx="4" fill="#92400E" stroke="#FACC15" stroke-width="2"/><text x="338" y="18" text-anchor="middle" fill="#FEF08A" font-size="12" font-weight="900">60②</text>
                                <rect x="372" y="0" width="56" height="28" rx="4" fill="#16A34A" stroke="#86EFAC" stroke-width="2.2"/><text x="400" y="18" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">72③★</text>
                                <rect x="434" y="0" width="56" height="28" rx="4" fill="#1E293B" stroke="#64748B"/><text x="462" y="18" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">88</text>
                            </g>
                            <!-- 範囲バー -->
                            <line x1="26" y1="68" x2="516" y2="68" stroke="#38BDF8" stroke-width="2.5"/>
                            <text x="270" y="81" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="800">1回目: 0..7 (mid=3: 34&lt;72 → hidari=4)</text>
                            <line x1="274" y1="90" x2="516" y2="90" stroke="#FACC15" stroke-width="2.5"/>
                            <text x="395" y="103" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="800">2回目: 4..7 (mid=5: 60&lt;72 → hidari=6) → 3回目 mid=6 発見!</text>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム2：昇順配列に対する二分探索（DNCL）</div>
<pre class="dncl-code"><span class="ln">01</span> hidari = 0
<span class="ln">02</span> migi = 要素数(A) - 1
<span class="ln">03</span> mitsukatta = -1
<span class="ln">04</span> hidari &lt;= migi の間繰り返す：
<span class="ln">05</span>   mannaka = (hidari + migi) ÷ 2   # 整数商（切り捨て）
<span class="ln">06</span>   もし A[mannaka] == key ならば：
<span class="ln">07</span>     mitsukatta = mannaka
<span class="ln">08</span>     繰り返しを抜ける
<span class="ln">09</span>   そうでなくもし A[mannaka] &lt; key ならば：
<span class="ln">10</span>     hidari = <span class="blank-chip">【 ヌ 】</span>
<span class="ln">11</span>   そうでなければ：
<span class="ln">12</span>     migi = <span class="blank-chip">【 ネ 】</span></pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【ヌ】【ネ】【ノ】【ハ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q3b_1',
                    label: 'テ',
                    points: 3,
                    unit: '第4章：バブルソート内側ループ上限',
                    prompt: 'プログラム1の 04 行目【テ】に入る、確定済みの右端 i 個を除外する内側ループ j の上限式を選べ。',
                    opts: [
                        'n - 2 - i',
                        'n - 1 - i',
                        'n - i',
                        'n - 2 + i'
                    ],
                    ans: 0,
                    explain: '隣接要素 Code[j] と Code[j + 1] を比較するため、初期（i=0）でも j の最大値は n - 2。さらにパスごとに右端が i 個ずつ確定するため上限は n - 2 - i となる！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_2',
                    label: 'ト',
                    points: 3,
                    unit: '第4章：交換有無フラグの記録',
                    prompt: 'プログラム1の 09 行目【ト】に入る「このパスで交換が発生したことを示す値」を選べ。',
                    opts: [
                        '1',
                        '0',
                        '-1',
                        'n'
                    ],
                    ans: 0,
                    explain: 'パスの冒頭（03行目）で changed = 0 に初期化しているため、交換が実行されたら changed = 1 を立てて「まだ整列途中だった」と記録する。',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_3',
                    label: 'ナ',
                    points: 3,
                    unit: '第4章：早期終了条件（計算量削減）',
                    prompt: 'プログラム1の 10 行目【ナ】に入る「整列完了と判定して外側ループを打ち切る条件式」を選べ。',
                    opts: [
                        'changed == 0',
                        'changed == 1',
                        'i == n - 2',
                        'Code[0] < Code[1]'
                    ],
                    ans: 0,
                    explain: '1回のパスで隣接交換が1度も起きなかった（changed == 0）なら全要素が昇順になっている証拠。残りパスを待たずに繰り返しを抜ける！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_4',
                    label: 'ニ',
                    points: 3,
                    unit: '第4章：改良版バブルソートの比較回数削減',
                    prompt: 'Code = [12, 25, 18, 34, 49] にプログラム1を実行した合計比較回数と、改良前（10回）から削減できた比較回数の組合せを選べ。',
                    opts: [
                        '合計 7 回比較し、改良前より 3 回削減できた',
                        '合計 4 回比較し、改良前より 6 回削減できた',
                        '合計 9 回比較し、改良前より 1 回削減できた',
                        '合計 6 回比較し、改良前より 4 回削減できた'
                    ],
                    ans: 0,
                    explain: 'パス1(i=0)で4回比較し25と18を交換(changed=1)。パス2(i=1)で3回比較し交換ゼロ(changed=0)となり早期終了！合計 4+3 = 7回比較で、改良前(4+3+2+1=10回)より 3回削減！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_5',
                    label: 'ヌ',
                    points: 3,
                    unit: '第4章：二分探索の左端更新',
                    prompt: 'プログラム2の 10 行目【ヌ】に入る、A[mannaka] < key のとき右半分へ探索範囲を絞る更新式を選べ。',
                    opts: [
                        'mannaka + 1',
                        'mannaka - 1',
                        'mannaka',
                        'migi - 1'
                    ],
                    ans: 0,
                    explain: '中央値より key が大きいので答えは右半分にある。すでに不一致と確認済みの mannaka 自身も除外するため、新しい左端は mannaka + 1 にする！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_6',
                    label: 'ネ',
                    points: 3,
                    unit: '第4章：二分探索の右端更新',
                    prompt: 'プログラム2の 12 行目【ネ】に入る、A[mannaka] > key のとき左半分へ探索範囲を絞る更新式を選べ。',
                    opts: [
                        'mannaka - 1',
                        'mannaka + 1',
                        'mannaka',
                        'hidari + 1'
                    ],
                    ans: 0,
                    explain: '中央値より key が小さいので答えは左半分にある。中央 mannaka を除外して新しい右端を mannaka - 1 に縮める。',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_7',
                    label: 'ノ',
                    points: 4,
                    unit: '第4章：二分探索のトレースと比較回数',
                    prompt: '図3B-2の昇順配列 A = [12, 18, 25, 34, 49, 60, 72, 88] から key = 72 を探すときの mannaka の推移と、線形探索と比べた比較回数の差を選べ。',
                    opts: [
                        'mannaka は 3 → 5 → 6 と推移し、線形探索（7回）より 4 回少ない 3 回で発見',
                        'mannaka は 4 → 6 と推移し、線形探索（7回）より 5 回少ない 2 回で発見',
                        'mannaka は 3 → 4 → 5 → 6 と推移し、線形探索（7回）より 3 回少ない 4 回で発見',
                        'mannaka は 3 → 5 → 7 → 6 と推移し、線形探索（8回）より 4 回少ない 4 回で発見'
                    ],
                    ans: 0,
                    explain: '1回目 (0+7)÷2=3(34<72)→hidari=4、2回目 (4+7)÷2=5(60<72)→hidari=6、3回目 (6+7)÷2=6(72==72)で発見（計3回）！先頭から順に調べる線形探索は A[0]〜A[6] の7回なので4回少ない！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_8',
                    label: 'ハ',
                    points: 3,
                    unit: '第4章：+1忘れ無限ループバグ ＆ 計算量 O(log2 N)',
                    prompt: '10行目を誤って hidari = mannaka（+1 忘れ）としたまま配列に存在しない key = 99 を探索したときの挙動と、昇順1,000要素での二分探索の最大比較回数（目安）の組合せを選べ。',
                    opts: [
                        'hidari = 6, migi = 7 で mannaka = 6 のまま無限ループになる ／ 最大約 10 回',
                        'hidari = 7, migi = 7 で1回余計に比較した後に正常終了する ／ 最大約 500 回',
                        '配列の添字が負の数になり範囲外エラーで強制停止する ／ 最大約 10 回',
                        '要素 A[0] が誤って一致と判定され mitsukatta = 0 を返す ／ 最大約 100 回'
                    ],
                    ans: 0,
                    explain: 'hidari=6, migi=7 のとき (6+7)÷2 の切り捨ては常に 6！+1 を忘れると hidari が 6 のまま更新されず永遠に無限ループに陥る。また 2^10 = 1024 より1,000件でも最大約10回で探索完了する！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                }
            ],

            // 第3問B 動的ステップトレース表データ（2シナリオ）
            traceScenarios: [
                {
                    id: 'tr_bubble',
                    title: '④ バブルソート早期終了改良（10回→7回）',
                    desc: 'Code = [12, 25, 18, 34, 49] で交換有無フラグ changed がどう働き、パス3・4の無駄な比較3回をカットするか追跡！',
                    cols: ['パス (i)', 'j 範囲', '比較回数', '交換発生？', 'パス終了後 Code', '判定'],
                    rows: [
                        ['開始前', '-', '0回', '-', '[12, 25, 18, 34, 49]', '標準版なら全4パス計10回比較'],
                        ['パス1 (i=0)', '0〜3', '4回', 'あり (25⇄18)', '[12, 18, 25, 34, 49]', 'changed = 1 → 次パスへ'],
                        ['パス2 (i=1)', '0〜2', '3回', 'なし (0回)', '[12, 18, 25, 34, 49]', 'changed == 0 → 早期終了！'],
                        ['(省略パス3)', '0〜1', '0回 (2回削減)', '実行せず', '（整列完了済み）', '改良により無駄な比較をカット'],
                        ['(省略パス4)', '0〜0', '0回 (1回削減)', '実行せず', '（合計 7回で完了！）', '標準10回 → 7回（3回削減）']
                    ]
                },
                {
                    id: 'tr_bsearch',
                    title: '⑤ 二分探索（key=72発見 vs +1忘れ無限ループ）',
                    desc: 'A = [12, 18, 25, 34, 49, 60, 72, 88] における正常探索と、key=99 で「+1」を忘れた瞬間に起きる無限ループ地獄を比較！',
                    cols: ['回数', '正常版(key=72) [L..R]', '正常版 mid / A[mid]', 'バグ版(key=99) [L..R]', 'バグ版 mid / 次L', 'ポイント'],
                    rows: [
                        ['1回目', '0 .. 7', 'mid=3 / 34 < 72', '0 .. 7', 'mid=3 → L=3', '正常版は L=mid+1=4 へ進む'],
                        ['2回目', '4 .. 7', 'mid=5 / 60 < 72', '3 .. 7', 'mid=5 → L=5', '正常版は L=mid+1=6 へ進む'],
                        ['3回目', '6 .. 7', 'mid=6 / 72 == 72 ★', '5 .. 7', 'mid=6 → L=6', '正常版はわずか3回で発見終了！'],
                        ['4回目', '（探索完了）', 'mitsukatta = 6', '6 .. 7', 'mid=6 → L=6 (!)', '(6+7)÷2=6 なので L が動かない！'],
                        ['5回目〜', '（探索完了）', '（比較3回で終了）', '6 .. 7 (永久固定)', 'mid=6 → L=6 (無限!)', '+1 忘れによる典型無限ループバグ']
                    ]
                }
            ]
        },

        // ====================================================================
        // 第4問（25点・データの活用・8空欄）
        // ====================================================================
        {
            id: 'sec4',
            number: 4,
            shortTitle: '第4問',
            title: '第4問 データの活用（移動平均・箱ひげ図・残差プロット±3σ・因果3条件・帯グラフ）',
            scoreTotal: 25,
            targetMinutes: 15,
            castName: '一匹狼の柴犬刑事 ＆ ブロッコリー分析官',
            castQuote: '「第4問は2026追試初登場の『移動平均（平滑化＆幅比較）』＋『残差プロット ±3σ』＋『因果3条件』の最強フルコースだワン！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第4問（配点 25点 / 目安15分）：売店の日別販売トレンドと学習・得点データ分析</span>
                    <p><strong>柴犬刑事</strong>と<strong>ブロッコリー分析官</strong>は、高校売店における冷やしちくわうどんの日別販売数（7日間）と、2・3年生200名の学習・定期テスト得点データを分析している。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　時系列データの移動平均（平滑化と幅の比較）</h4>
                    <p>日別の販売数（生データ）は天気や曜日の影響で上下に激しく変動するため、ある日とその前後 <code>±k</code> 日分の平均をとる<strong>移動平均</strong>を用いて全体の傾向を調べることにした（<strong>表4-1・図4-0</strong>）。</p>

                    <div class="fig-cap">表4-1：冷やしちくわうどんの日別販売数と「前後±1日（3日分）移動平均」</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>日付</th><th>1日目</th><th>2日目</th><th>3日目</th><th>4日目</th><th>5日目</th><th>6日目</th><th>7日目</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>日別販売数（個）</td><td>18</td><td>30</td><td>12</td><td>24</td><td>36</td><td>18</td><td>30</td></tr>
                            <tr><td>3日移動平均（±1日）</td><td>—</td><td>20.0</td><td>22.0</td><td><strong>[ ? ]</strong></td><td>26.0</td><td>28.0</td><td>—</td></tr>
                            <tr><td>5日移動平均（±2日）</td><td>—</td><td>—</td><td>24.0</td><td>24.0</td><td>24.0</td><td>—</td><td>—</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:8px;">
                        <div class="fig-cap">図4-0：日別販売数（生データ）vs 3日移動平均（±1日）vs 5日移動平均（±2日）</div>
                        <svg viewBox="0 0 540 180" class="exam-svg" aria-label="移動平均の比較折れ線グラフ">
                            <rect x="2" y="2" width="536" height="176" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 軸: yは0→148, 40→28 (1個=3px) / xは1日目→76, 7日目→496 (1日=70px) -->
                            <line x1="56" y1="24" x2="56" y2="148" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="56" y1="148" x2="516" y2="148" stroke="#64748B" stroke-width="1.5"/>
                            <!-- 水平補助線 -->
                            <g stroke="#1E293B" stroke-width="1">
                                <line x1="56" y1="118" x2="516" y2="118"/>
                                <line x1="56" y1="88" x2="516" y2="88"/>
                                <line x1="56" y1="58" x2="516" y2="58"/>
                                <line x1="56" y1="28" x2="516" y2="28"/>
                            </g>
                            <g fill="#94A3B8" font-size="10" text-anchor="end">
                                <text x="49" y="151">0</text><text x="49" y="121">10</text><text x="49" y="91">20</text><text x="49" y="61">30</text><text x="49" y="31">40個</text>
                            </g>
                            <g fill="#94A3B8" font-size="10" text-anchor="middle">
                                <text x="76" y="164">1日目</text><text x="146" y="164">2日目</text><text x="216" y="164">3日目</text><text x="286" y="164">4日目</text><text x="356" y="164">5日目</text><text x="426" y="164">6日目</text><text x="496" y="164">7日目</text>
                            </g>
                            <!-- 生データ折れ線: (76,94)(146,58)(216,112)(286,76)(356,40)(426,94)(496,58) -->
                            <polyline points="76,94 146,58 216,112 286,76 356,40 426,94 496,58" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,3"/>
                            <g fill="#CBD5E1">
                                <circle cx="76" cy="94" r="3.5"/><circle cx="146" cy="58" r="3.5"/><circle cx="216" cy="112" r="3.5"/><circle cx="286" cy="76" r="3.5"/><circle cx="356" cy="40" r="3.5"/><circle cx="426" cy="94" r="3.5"/><circle cx="496" cy="58" r="3.5"/>
                            </g>
                            <!-- 3日移動平均(±1日): 2日目20(88)→3日目22(82)→4日目24(76)→5日目26(70)→6日目28(64) -->
                            <polyline points="146,88 216,82 286,76 356,70 426,64" fill="none" stroke="#38BDF8" stroke-width="3.2"/>
                            <g fill="#38BDF8">
                                <circle cx="146" cy="88" r="4.5"/><circle cx="216" cy="82" r="4.5"/><circle cx="286" cy="76" r="5" fill="#FACC15"/><circle cx="356" cy="70" r="4.5"/><circle cx="426" cy="64" r="4.5"/>
                            </g>
                            <!-- 5日移動平均(±2日): 3日目24(76)→4日目24(76)→5日目24(76) -->
                            <polyline points="216,76 286,76 356,76" fill="none" stroke="#F472B6" stroke-width="3.2"/>
                            <g fill="#F472B6">
                                <circle cx="216" cy="76" r="4"/><circle cx="356" cy="76" r="4"/>
                            </g>
                            <!-- 凡例 -->
                            <line x1="72" y1="18" x2="94" y2="18" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4,2"/>
                            <text x="99" y="21" fill="#CBD5E1" font-size="10" font-weight="800">日別生データ</text>
                            <line x1="184" y1="18" x2="206" y2="18" stroke="#38BDF8" stroke-width="3"/>
                            <text x="211" y="21" fill="#38BDF8" font-size="10" font-weight="900">3日移動平均(±1日)</text>
                            <line x1="336" y1="18" x2="358" y2="18" stroke="#F472B6" stroke-width="3"/>
                            <text x="363" y="21" fill="#F472B6" font-size="10" font-weight="900">5日移動平均(±2日)</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【ヒ】【フ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　箱ひげ図と単回帰直線・残差プロット（±3σ外れ値）</h4>
                    <div class="svg-frame">
                        <div class="fig-cap">図4-1：4クラス（A〜D組）の定期テスト得点の箱ひげ図</div>
                        <svg viewBox="0 0 540 185" class="exam-svg" aria-label="4クラスの箱ひげ図">
                            <rect x="2" y="2" width="536" height="181" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 横目盛り 30〜100 (x = 70 + (val-30)*6.2) -->
                            <line x1="70" y1="154" x2="504" y2="154" stroke="#64748B" stroke-width="1.5"/>
                            <g fill="#94A3B8" font-size="10" text-anchor="middle">
                                <line x1="70" y1="20" x2="70" y2="154" stroke="#1E293B"/><text x="70" y="170">30</text>
                                <line x1="132" y1="20" x2="132" y2="154" stroke="#1E293B"/><text x="132" y="170">40</text>
                                <line x1="194" y1="20" x2="194" y2="154" stroke="#1E293B"/><text x="194" y="170">50</text>
                                <line x1="256" y1="20" x2="256" y2="154" stroke="#1E293B"/><text x="256" y="170">60</text>
                                <line x1="318" y1="20" x2="318" y2="154" stroke="#1E293B"/><text x="318" y="170">70</text>
                                <line x1="380" y1="20" x2="380" y2="154" stroke="#1E293B"/><text x="380" y="170">80</text>
                                <line x1="442" y1="20" x2="442" y2="154" stroke="#1E293B"/><text x="442" y="170">90</text>
                                <line x1="504" y1="20" x2="504" y2="154" stroke="#1E293B"/><text x="504" y="170">100点</text>
                            </g>
                            <!-- A組: 40, 55, 68, 78, 92 -->
                            <text x="56" y="39" text-anchor="end" fill="#E2E8F0" font-size="12" font-weight="900">A組</text>
                            <line x1="132" y1="35" x2="454" y2="35" stroke="#38BDF8" stroke-width="2"/>
                            <line x1="132" y1="27" x2="132" y2="43" stroke="#38BDF8" stroke-width="2"/>
                            <line x1="454" y1="27" x2="454" y2="43" stroke="#38BDF8" stroke-width="2"/>
                            <rect x="225" y="25" width="143" height="20" fill="#0284C7" fill-opacity="0.55" stroke="#38BDF8" stroke-width="2"/>
                            <line x1="306" y1="25" x2="306" y2="45" stroke="#FACC15" stroke-width="3"/>
                            <text x="306" y="21" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="800">68</text>
                            <!-- B組: 35, 52, 74, 82, 96 -->
                            <text x="56" y="73" text-anchor="end" fill="#FACC15" font-size="12" font-weight="900">B組</text>
                            <line x1="101" y1="69" x2="479" y2="69" stroke="#F472B6" stroke-width="2"/>
                            <line x1="101" y1="61" x2="101" y2="77" stroke="#F472B6" stroke-width="2"/>
                            <line x1="479" y1="61" x2="479" y2="77" stroke="#F472B6" stroke-width="2"/>
                            <rect x="206" y="59" width="186" height="20" fill="#DB2777" fill-opacity="0.55" stroke="#F472B6" stroke-width="2"/>
                            <line x1="343" y1="59" x2="343" y2="79" stroke="#FACC15" stroke-width="3"/>
                            <text x="343" y="55" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="900">74</text>
                            <!-- C組: 48, 64, 70, 76, 88 (IQR=12) -->
                            <text x="56" y="107" text-anchor="end" fill="#A3E635" font-size="12" font-weight="900">C組</text>
                            <line x1="182" y1="103" x2="430" y2="103" stroke="#A3E635" stroke-width="2"/>
                            <line x1="182" y1="95" x2="182" y2="111" stroke="#A3E635" stroke-width="2"/>
                            <line x1="430" y1="95" x2="430" y2="111" stroke="#A3E635" stroke-width="2"/>
                            <rect x="281" y="93" width="74" height="20" fill="#65A30D" fill-opacity="0.6" stroke="#A3E635" stroke-width="2"/>
                            <line x1="318" y1="93" x2="318" y2="113" stroke="#FACC15" stroke-width="3"/>
                            <text x="318" y="89" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="800">70 (IQR=12)</text>
                            <!-- D組: 30, 45, 62, 80, 98 -->
                            <text x="56" y="141" text-anchor="end" fill="#E2E8F0" font-size="12" font-weight="900">D組</text>
                            <line x1="70" y1="137" x2="492" y2="137" stroke="#FB923C" stroke-width="2"/>
                            <line x1="70" y1="129" x2="70" y2="145" stroke="#FB923C" stroke-width="2"/>
                            <line x1="492" y1="129" x2="492" y2="145" stroke="#FB923C" stroke-width="2"/>
                            <rect x="163" y="127" width="217" height="20" fill="#EA580C" fill-opacity="0.5" stroke="#FB923C" stroke-width="2"/>
                            <line x1="268" y1="127" x2="268" y2="147" stroke="#FACC15" stroke-width="3"/>
                            <text x="268" y="123" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="800">62</text>
                        </svg>
                    </div>

                    <p style="margin-top:8px;">次に、平日学習時間 <code>x</code>（時間）からテスト得点 <code>y</code>（点）を予測する単回帰直線 <code>y = 10x + 45</code> を求め、抽出15名について<strong>残差（<code>実測値 − 推定値</code>）</strong>をプロットしたものが図4-2である。残差の標準偏差は <code>σ = 5.0 点</code> であり、<code>±3σ</code>（<code>±15 点</code>）の破線を示している。</p>

                    <div class="svg-frame">
                        <div class="fig-cap">図4-2：単回帰直線 <code>y = 10x + 45</code> に対する残差プロット（15名、±3σ = ±15点）</div>
                        <svg viewBox="0 0 540 218" class="exam-svg" aria-label="残差プロット図">
                            <rect x="2" y="2" width="536" height="214" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 軸: y=0 は 106px。1点=3.6px (+20→34, +15→52, -15→160, -20→178) -->
                            <!-- x: 0h→68px, 5h→508px (1h=88px) -->
                            <line x1="68" y1="24" x2="68" y2="188" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="68" y1="106" x2="514" y2="106" stroke="#38BDF8" stroke-width="2"/>
                            <!-- +3σ / -3σ 破線 -->
                            <line x1="68" y1="52" x2="514" y2="52" stroke="#F43F5E" stroke-width="1.8" stroke-dasharray="6,4"/>
                            <line x1="68" y1="160" x2="514" y2="160" stroke="#F43F5E" stroke-width="1.8" stroke-dasharray="6,4"/>
                            <text x="510" y="46" text-anchor="end" fill="#FDA4AF" font-size="10.5" font-weight="900">+3σ (+15点)</text>
                            <text x="510" y="174" text-anchor="end" fill="#FDA4AF" font-size="10.5" font-weight="900">-3σ (-15点)</text>
                            <!-- 縦軸ラベル -->
                            <g fill="#94A3B8" font-size="10" text-anchor="end">
                                <text x="61" y="38">+20</text>
                                <text x="61" y="56" fill="#FDA4AF">+15</text>
                                <text x="61" y="110" fill="#38BDF8">0</text>
                                <text x="61" y="164" fill="#FDA4AF">-15</text>
                                <text x="61" y="182">-20</text>
                            </g>
                            <!-- 横軸ラベル -->
                            <g fill="#94A3B8" font-size="10" text-anchor="middle">
                                <text x="68" y="203">0h</text>
                                <text x="156" y="203">1h</text>
                                <text x="244" y="203">2h</text>
                                <text x="332" y="203">3h</text>
                                <text x="420" y="203">4h</text>
                                <text x="508" y="203">5h (学習時間 x)</text>
                            </g>
                            <!-- 内側正常点（12点） -->
                            <g fill="#38BDF8">
                                <circle cx="112" cy="95" r="4.5"/>
                                <circle cx="156" cy="117" r="4.5"/>
                                <circle cx="182" cy="99" r="4.5"/>
                                <circle cx="226" cy="124" r="4.5"/>
                                <circle cx="244" cy="92" r="4.5"/>
                                <circle cx="288" cy="56" r="4.5"/><!-- +14 内側ギリギリ -->
                                <circle cx="305" cy="113" r="4.5"/>
                                <circle cx="350" cy="88" r="4.5"/>
                                <circle cx="376" cy="156" r="4.5"/><!-- -14 内側ギリギリ -->
                                <circle cx="402" cy="101" r="4.5"/>
                                <circle cx="446" cy="120" r="4.5"/>
                                <circle cx="480" cy="94" r="4.5"/>
                            </g>
                            <!-- 外れ値3点（±3σ超え！） -->
                            <circle cx="200" cy="45" r="6" fill="#F43F5E" stroke="#FEF08A" stroke-width="2"/>
                            <text x="200" y="34" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">+17</text>

                            <circle cx="332" cy="41" r="6" fill="#F43F5E" stroke="#FEF08A" stroke-width="2"/>
                            <text x="332" y="30" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">+18 (x=3.0)</text>

                            <circle cx="420" cy="174" r="6" fill="#F43F5E" stroke="#FEF08A" stroke-width="2"/>
                            <text x="420" y="191" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">-19</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【ヘ】【ホ】【マ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　因果関係3条件の検証と帯グラフ（割合 vs 実数）</h4>
                    <p>追加調査で、次の2つの強い相関が見つかった：<br>
                    ・<strong>相関①</strong>：「塾に通う生徒ほどテスト得点が高い」（実は『家庭の学習環境・学習意欲』が通塾と得点の両方を押し上げている）<br>
                    ・<strong>相関②</strong>：「栄養ドリンクを飲む回数が多い生徒ほど深夜学習時間が長い」（実は『深夜まで勉強するから眠気覚ましに飲む』）</p>

                    <div class="svg-frame" style="margin-top:8px;">
                        <div class="fig-cap">図4-3：学年別「1日2時間以上学習する生徒の割合」帯グラフ（対象200名）</div>
                        <svg viewBox="0 0 540 132" class="exam-svg" aria-label="学年別帯グラフ">
                            <rect x="2" y="2" width="536" height="128" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <!-- 2年生: 120人 (50% / 50%) -->
                            <text x="16" y="42" fill="#38BDF8" font-size="12" font-weight="900">2年生</text>
                            <text x="16" y="57" fill="#94A3B8" font-size="10">(計 120人)</text>
                            <rect x="96" y="24" width="210" height="36" rx="4" fill="#0284C7"/>
                            <text x="201" y="47" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">2時間以上：50%</text>
                            <rect x="308" y="24" width="210" height="36" rx="4" fill="#334155"/>
                            <text x="413" y="47" text-anchor="middle" fill="#CBD5E1" font-size="12" font-weight="800">2時間未満：50%</text>
                            <!-- 3年生: 80人 (60% / 40%) -->
                            <text x="16" y="94" fill="#F472B6" font-size="12" font-weight="900">3年生</text>
                            <text x="16" y="109" fill="#94A3B8" font-size="10">(計 80人)</text>
                            <rect x="96" y="76" width="252" height="36" rx="4" fill="#DB2777"/>
                            <text x="222" y="99" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">2時間以上：60%</text>
                            <rect x="350" y="76" width="168" height="36" rx="4" fill="#334155"/>
                            <text x="434" y="99" text-anchor="middle" fill="#CBD5E1" font-size="12" font-weight="800">2時間未満：40%</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の <strong>【ミ】【ム】【メ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q4_1',
                    label: 'ヒ',
                    points: 3,
                    unit: '第6章：時系列データの移動平均計算',
                    prompt: '表4-1の空欄に入る「4日目を中心とした3日移動平均（前後±1日）」の値と、移動平均を用いる主な目的の組合せとして正しいものを選べ。',
                    opts: [
                        '24.0 個 ／ 短期的な変動（ノイズ）をならして全体の傾向を見やすくするため',
                        '22.0 個 ／ 短期的な変動（ノイズ）を強調して1日ごとの最大差を広げるため',
                        '24.0 個 ／ データの欠損値をすべて0で補完して標本数を2倍に増やすため',
                        '28.0 個 ／ 相関係数が常に +1.0 になるよう外れ値だけを自動削除するため'
                    ],
                    ans: 0,
                    explain: '4日目(24)とその前後1日（3日目12・5日目36）の3日平均 ＝ (12 + 24 + 36) ÷ 3 ＝ 72 ÷ 3 ＝ 24.0個！ギザギザした日別データでも、3日移動平均をとると 20→22→24→26→28 と右肩上がりの全体傾向がくっきり浮かび上がる。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_2',
                    label: 'フ',
                    points: 3,
                    unit: '第6章：移動平均の幅（±1日 vs ±2日）の比較',
                    prompt: '図4-0のように移動平均の幅を「前後±1日（3日分）」から「前後±2日（5日分）」へ広げたときに生じる変化として最も適切なものを選べ。',
                    opts: [
                        'グラフはより滑らかになる一方、両端で移動平均を計算できない日数が増え、急変への反応は鈍くなる。',
                        'グラフの細かい上下動はかえって激しくなり、両端で移動平均を計算できる日数はさらに増える。',
                        '元の生データの最大値より高い新たなピークが必ず出現し、計算対象の日数幅は半分に縮小する。',
                        '両端の欠落日数はまったく変わらないまま、1日ごとの突発的な天気ノイズだけを正確に拡大表示できる。'
                    ],
                    ans: 0,
                    explain: '移動平均の幅を広げるほど短期ノイズが強くならされて曲線は滑らかになるが、前後により多くの日数が必要になるため両端の欠落日が増え（±1日は両端2日、±2日は両端4日欠落）、急な変化への追従も鈍くなる（2026年追試第4問の核心！）。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_3',
                    label: 'ヘ',
                    points: 3,
                    unit: '第6章：箱ひげ図・中央値・四分位範囲',
                    prompt: '図4-1の4クラスの箱ひげ図から読み取れる正しい記述を選べ。',
                    opts: [
                        '中央値が最も高いのは B組（74点）であり、四分位範囲が最も小さいのは C組（12点）である。',
                        '中央値が最も高いのは C組（70点）であり、四分位範囲が最も大きいのは A組（23点）である。',
                        '最大値が最も高いのは B組（96点）であり、最小値と最大値の差（範囲）が最小なのは D組である。',
                        'A組とC組はいずれも平均値が80点を超えており、D組には80点以上の生徒が1人も含まれない。'
                    ],
                    ans: 0,
                    explain: '中央値は B組(74) > C組(70) > A組(68) > D組(62) で B組がトップ。箱の幅（四分位範囲 IQR = Q3−Q1）は C組が 76−64 = 12点で最小！なお箱ひげ図だけで平均値は断定できない。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_4',
                    label: 'ホ',
                    points: 3,
                    unit: '第6章：単回帰直線と残差の計算',
                    prompt: '単回帰直線 y = 10x + 45 において、平日学習時間 x = 3.0 時間、実測テスト得点が 93 点であった生徒の残差（実測値 − 推定値）として正しいものを選べ。',
                    opts: [
                        '+18 点',
                        '-18 点',
                        '+15 点',
                        '+48 点'
                    ],
                    ans: 0,
                    explain: '推定値 y_hat = 10 × 3.0 + 45 = 75 点。残差 = 実測値 − 推定値 = 93 − 75 = +18 点！引き算の向きを逆にして -18 点とする引っかけに要注意。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_5',
                    label: 'マ',
                    points: 3,
                    unit: '第6章：残差プロットと ±3σ 外れ値',
                    prompt: '残差プロット（図4-2）の一般的性質と、図4-2において ±3σ（±15点）を超える外れ値データ点の個数の組合せを選べ。',
                    opts: [
                        '予測精度が高いほど残差は 0 付近に集まり、±3σ を超える点は 3 個である。',
                        '予測精度が高いほど残差は右上がりに広がり、±3σ を超える点は 5 個である。',
                        '予測精度が高いほど残差は 0 付近に集まり、±3σ を超える点は 2 個である。',
                        '予測精度が高いほど残差はすべて正の値をとり、±3σ を超える点は 4 個である。'
                    ],
                    ans: 0,
                    explain: '回帰直線の当てはまりが良いほど誤差が小さく、残差は 0 の水平線付近に集まる。図4-2で ±15 点の赤破線より外側にあるのは +17, +18, -19 の計3個（+14 と -14 は内側なので数えない！）。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_6',
                    label: 'ミ',
                    points: 4,
                    unit: '第6章：因果関係の3条件（逆因果 vs 第三の要因）',
                    prompt: '問3の相関①・相関②がそれぞれ「直接の因果関係がある」と断定できない理由の組合せとして正しいものを選べ。',
                    opts: [
                        '① 第三の要因（交絡因子）が存在する ／ ② 時間的順序（逆因果）の可能性がある',
                        '① 時間的順序（逆因果）の可能性がある ／ ② 第三の要因（交絡因子）が存在する',
                        '① そもそも2変数間に相関が存在しない ／ ② 標本数が100名未満で統計検定ができない',
                        '① 外れ値を除外し忘れたための計算ミス ／ ② 散布図の縦軸と横軸の目盛りが等間隔でない'
                    ],
                    ans: 0,
                    explain: '①は「家庭環境・学習意欲」という共通の第三の要因が通塾と得点の両方を動かす擬似相関。②は「飲む→深夜勉強する」ではなく「深夜勉強する→飲む」という因果の向きが逆転した時間的順序（逆因果）の問題！',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_7',
                    label: 'ム',
                    points: 3,
                    unit: '第6章：帯グラフ（割合 vs 実数の罠）',
                    prompt: '図4-3の帯グラフ（2年生計120人・3年生計80人）について、「1日2時間以上学習する生徒」の割合と人数（実数）の比較として正しいものを選べ。',
                    opts: [
                        '割合は 3年生の方が高いが、人数（実数）は 2年生の方が 12 人多い。',
                        '割合も人数（実数）もともに 3年生の方が多く、差は 10 人である。',
                        '割合は 3年生の方が高いが、人数（実数）は両学年とも同じ 60 人である。',
                        '割合は 2年生の方が高く、人数（実数）も 2年生の方が 40 人多い。'
                    ],
                    ans: 0,
                    explain: '割合は 3年生(60%) > 2年生(50%)。しかし実数は 2年生 = 120×0.50 = 60人、3年生 = 80×0.60 = 48人なので、2年生の方が 60 − 48 = 12人多い！帯グラフは必ず母数を掛けて検算する癖をつけよう。',
                    reviewApp: { title: 'ねこ税務署・お小遣い帳の査察', url: `${GH_BASE}/joho1-ch6-stats-audit/` }
                },
                {
                    id: 'q4_8',
                    label: 'メ',
                    points: 3,
                    unit: '第1章・第6章：オープンデータ比較・調査整合性',
                    prompt: '学校の調査結果と自治体の公開オープンデータを突き合わせて考察する際、分析者が確認すべき前提として最も適切なものを選べ。',
                    opts: [
                        '異なる年度や対象母集団のデータを比較する際は、定義や調査年の整合性と抽出の偏りを確認する必要がある。',
                        '公的機関が公開しているオープンデータであれば、調査年度が5年ずれていても無条件に同一基準で合算できる。',
                        'SNS上の匿名の口コミ集計は回答数さえ多ければ、無作為抽出した公的統計より常にバイアスが小さい。',
                        '相関係数が 0.8 以上であれば、対象者の年齢層や定義が異なっていても必ず直接の因果関係が証明される。'
                    ],
                    ans: 0,
                    explain: '異なるデータソースを結合・比較するときは「調査年度の一致」「項目の定義（例：学習時間に塾を含むか）」「サンプリングバイアス（対象者の偏り）」を必ず確認するのがデータリテラシーの要。',
                    reviewApp: { title: 'バズりペンギンの情報社会テレビ局', url: `${GH_BASE}/joho1-ch1-media-tv/` }
                }
            ]
        }
    ]
};
