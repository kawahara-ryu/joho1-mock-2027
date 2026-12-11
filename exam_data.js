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
                    <p>次の問い（問1〜問4）に答えよ。ある高校の文化祭実行委員会に所属する脱力オールスターズ（柴犬さん・バナナさん・ペンギンさん・たこ焼きさん・おにぎりさん）は、情報科の先生と相談しながら、文化祭告知Webサイトの公開準備、オリジナルスタンプのデータ圧縮、校内ネットワーク障害の切り分け、および備品倉庫の自動ドア制御回路の点検を進めている。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　情報社会の法規・権利とセキュリティインシデント初動対応</h4>
                    <p>文化祭の広報班長を務める<strong>柴犬さん</strong>は、今年度の告知Webサイトを一般公開する直前に、部員や他クラスから寄せられた権利処理とパソコンのセキュリティに関する相談事項を整理し、情報科の先生に確認を求めた。表0は、相談された4件の事象（C-01〜C-04）を一覧にしたものである。</p>
                    <table class="exam-table">
                        <thead>
                            <tr><th>相談ID</th><th>発生した事象・検討中の作業内容</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>C-01</td><td>先行研究として公開された地域の歴史紹介記事の一部を、文化祭の企画趣旨を説明する文章の中で紹介したい（著作権法上の「引用」の要件を確認中）。</td></tr>
                            <tr><td>C-02</td><td>生成AIで作成したイラストや、休日に校門前の公道で撮影し通行人の顔が鮮明に映り込んだ写真を、告知サイトや物販グッズの表紙へそのまま掲載してよいか迷っている。</td></tr>
                            <tr><td>C-03</td><td>部室の共用PCで資料検索をしていたところ、突然「ウイルスに感染しました。今すぐ下記へ電話してください」という偽の警告画面が表示され、直後に受信していた不審な添付ファイルを誤って開いてしまい、マルウェア感染が強く疑われる状態になった。</td></tr>
                            <tr><td>C-04</td><td>放課後、部室の電話に「学校のシステム管理室」を名乗る人物から連絡があり、「緊急メンテナンスのため、告知サイト管理画面のログインIDとパスワードを口頭で教えてほしい」と求められた。</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>先生、C-01の引用やC-02の写真・AIイラストの扱いについて部員の間で意見が割れています。「学校の文化祭は非営利だから商業写真でも無断転載して大丈夫」「公道で撮った写真なら通行人の同意は不要」「生成AIが描いた絵は著作権が一切絡まない」という声も出ているのですが、本当でしょうか。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>どれもよくある誤解だね。<span class="exam-uline"><span class="uline-tag">(a)</span>著作権法上の引用の要件、非営利でのWeb公開（公衆送信）、生成AI画像の類似性・依拠性、そして肖像権</span>のそれぞれについて、法的な原則を正確に確認しよう。まず、他人の文章を適法に引用するには、自分の文章が「主」、引用部分が「従」となる主従関係を保ち、かぎ括弧などで範囲を明確に区別したうえで出所を明示する必要があるよ。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>なるほど、Webサイトに載せる行為は不特定多数への「公衆送信」になるから、非営利であっても無断転載は許されないのですね。それから先生、もっと緊急なのがC-03とC-04です！不審な添付ファイルを開いてしまったPCは、まず画面のサポート番号に電話するか、証拠を消すために怪しいファイルだけ手動で削除して再起動すべきでしょうか？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>待って、それは絶対にやってはいけないよ！偽の警告画面に書かれた番号は詐欺窓口だし、感染した端末が校内LANやインターネットに繋がったままだと、他のPCへ被害が拡大したり、保存データが外部の攻撃サーバへ送信されたりする恐れがある。まずは <span class="exam-uline"><span class="uline-tag">(b)</span>感染が疑われる端末に対して最優先で行うべき初動対応</span> を実行してから管理者に報告しよう。また、C-04のようにシステムの技術的な穴ではなく、人の信頼や焦りにつけ込んで機密情報を聞き出す手口には、特有の呼び方があることも覚えておこう。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】（下線部(a)）・【イ】（下線部(b)とC-04の手口）</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　ハフマン符号化によるデータ圧縮とPCM音声のデータ量計算</h4>
                    <p>デジタル企画班の<strong>バナナさん</strong>と<strong>ペンギンさん</strong>は、文化祭の来場者アンケート端末から送信される5種類のスタンプ文字（<code>A</code>, <code>B</code>, <code>C</code>, <code>D</code>, <code>E</code>）の履歴データを、通信量を抑えて保存する方法を検討している。ある時間帯に記録された計100文字の出現回数は<strong>表1</strong>のとおりであった。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">バナナさん：</span><span>5種類の文字を単純にすべて同じ長さのビット列（固定長符号）で表すと、1文字あたり最小何ビット必要になるかな？2ビットだと <code>2² = 4</code> 通りしか表せないから1文字足りないよね。だから1文字あたり3ビット必要で、100文字全部だと <code>3 × 100 = 300</code> ビットになる。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ペンギンさん：</span><span>でも表1を見ると、<code>A</code> が45回も出ているのに <code>E</code> は5回しか出ていないよ。出現回数が多い文字に短いビット列、少ない文字に長いビット列を割り当てる<strong>ハフマン符号化</strong>を使えば、元のデータを一切失わない可逆圧縮ができるはずだ。出現回数の小さい2つの節を毎回選び出して合体させると、<strong>図1</strong>のようなハフマン木が完成するね。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>その通り！図1では、まず最も少ない <code>E(5)</code> と <code>D(10)</code> を合体させて合計15の節を作り、次に <code>C(15)</code> と合体させて30、さらに <code>B(25)</code> と合体させて55、最後に <code>A(45)</code> と合体させて根の100になっている。木の左枝を <code>0</code>、右枝を <code>1</code> として根から葉までたどると、表1の右列の符号語が得られるよ。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">バナナさん：</span><span>符号の長さが文字によって1ビットから4ビットまでバラバラなのに、区切り記号なしでつなげて書いても本当に1通りに元へ戻せるのですか？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>いい質問だね。ハフマン木ではすべての文字が枝分かれの末端（葉）に配置されるから、どの文字の符号語も「別の文字の符号語の先頭部分」と一致しない（接頭語条件）。例えば <code>010110</code> を左から読めば、<code>0</code>(A) → <code>10</code>(B) → <code>110</code>(C) と迷わず一意に復号できるんだ。それでは、全100文字を図1の符号で表したときの総ビット数・削減ビット数、さらに別の符号列 <code>1011001110</code> を復号した文字列を求めてみよう。</span></div>
                    </div>

                    <div class="dual-visual-grid">
                        <div>
                            <div class="fig-cap">表1：スタンプ5文字の出現回数と符号（計100文字）</div>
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
                            <div class="fig-cap">図1：スタンプ5文字のハフマン木（左枝=0, 右枝=1）</div>
                            <svg viewBox="0 0 360 225" class="exam-svg" aria-label="ハフマン木">
                                <rect x="2" y="2" width="356" height="221" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                                <line x1="150" y1="30" x2="72" y2="76" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="150" y1="30" x2="225" y2="76" stroke="#F472B6" stroke-width="2.5"/>
                                <line x1="225" y1="76" x2="155" y2="124" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="225" y1="76" x2="275" y2="124" stroke="#F472B6" stroke-width="2.5"/>
                                <line x1="275" y1="124" x2="215" y2="170" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="275" y1="124" x2="312" y2="170" stroke="#F472B6" stroke-width="2.5"/>
                                <line x1="312" y1="170" x2="278" y2="205" stroke="#38BDF8" stroke-width="2.5"/>
                                <line x1="312" y1="170" x2="338" y2="205" stroke="#F472B6" stroke-width="2.5"/>
                                <text x="98" y="48" fill="#38BDF8" font-size="13" font-weight="900">0</text>
                                <text x="195" y="48" fill="#F472B6" font-size="13" font-weight="900">1</text>
                                <text x="178" y="98" fill="#38BDF8" font-size="13" font-weight="900">0</text>
                                <text x="256" y="98" fill="#F472B6" font-size="13" font-weight="900">1</text>
                                <text x="234" y="144" fill="#38BDF8" font-size="13" font-weight="900">0</text>
                                <text x="300" y="144" fill="#F472B6" font-size="13" font-weight="900">1</text>
                                <text x="284" y="186" fill="#38BDF8" font-size="12" font-weight="900">0</text>
                                <text x="332" y="186" fill="#F472B6" font-size="12" font-weight="900">1</text>
                                <circle cx="150" cy="30" r="16" fill="#1E293B" stroke="#FACC15" stroke-width="2"/>
                                <text x="150" y="34" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="800">100</text>
                                <circle cx="225" cy="76" r="15" fill="#1E293B" stroke="#94A3B8" stroke-width="1.8"/>
                                <text x="225" y="80" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="800">55</text>
                                <circle cx="275" cy="124" r="14" fill="#1E293B" stroke="#94A3B8" stroke-width="1.8"/>
                                <text x="275" y="128" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="800">30</text>
                                <circle cx="312" cy="170" r="13" fill="#1E293B" stroke="#94A3B8" stroke-width="1.8"/>
                                <text x="312" y="174" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="800">15</text>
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

                    <div class="exam-cond-box">
                        <div class="exam-cond-title">🎙️ 校内アナウンス音声のデジタル化（PCM非圧縮録音）条件</div>
                        <ul>
                            <li><strong>ペンギンさん</strong>は開会式用の校内アナウンスを、標本化周波数 <strong>20,000 Hz</strong>（1秒あたり20,000回測定）、量子化ビット数 <strong>16 bit</strong>、<strong>ステレオ（左右2チャネル）</strong> の設定でちょうど <strong>10秒間</strong> 非圧縮録音した。</li>
                            <li>なお、ファイルに付加されるヘッダ情報の容量は無視し、<strong>1 B = 8 bit、1 KB = 1,000 B</strong> としてデータ量を計算するものとする。</li>
                        </ul>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ウ】【エ】【オ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　Webサーバアクセスログの読解とルータ転送表の障害切り分け</h4>
                    <p>文化祭特設ページのリハーサル当日、来場者役の生徒から「ページを開いてもポスター画像が表示されず、企画への投票ボタンを押してもエラーになる」という報告が入った。ネットワーク担当の<strong>たこ焼きさん</strong>は、1台のブラウザが <code>https://school.example/fes.html</code> へアクセスした直後のWebサーバのアクセスログ（<strong>表2</strong>）を確認した。なお、ブラウザは最初にHTML文書を受信・解析し、その中に記述されているスタイルシート（CSS）や画像、APIのURLへ順次追加のHTTPリクエストを送信する仕組みである。</p>
                    <div class="fig-cap">表2：ブラウザが <code>/fes.html</code> を開いた際のWebサーバアクセスログ（抜粋）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>アクセス時刻</th><th>リクエスト（メソッド・パス）</th><th>HTTPステータスコード</th><th>応答サイズ</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>10:00:01.10</td><td><code>GET /fes.html</code></td><td><code>200</code></td><td>3,200 B</td></tr>
                            <tr><td>10:00:01.18</td><td><code>GET /style.css</code></td><td><code>200</code></td><td>1,800 B</td></tr>
                            <tr><td>10:00:01.21</td><td><code>GET /poster.png</code></td><td><code>404</code></td><td>512 B</td></tr>
                            <tr><td>10:00:01.25</td><td><code>GET /api/vote</code></td><td><code>500</code></td><td>240 B</td></tr>
                        </tbody>
                    </table>

                    <p>さらに別の教室（LAN1）にある受付PCから、体育館側ネットワーク（LAN3：<code>192.168.30.0/24</code>）に設置した集計サーバ（IPアドレス <code>192.168.30.5</code>）へ通信しようとしたところ、いつまで経っても応答が返ってこない障害も発生した。たこ焼きさんが経路上のルータ3台（R1〜R3）の接続構成と転送表（ルーティングテーブル）を調査した結果が<strong>図2</strong>である。ルータは受信したIPパケットの宛先IPアドレスと転送表を照合し、該当する次ホップへパケットを転送する。</p>

                    <div class="svg-frame" style="margin-top:10px;">
                        <div class="fig-cap">図2：校内ルータ3台の接続構成と宛先 <code>192.168.30.0/24</code> 向け転送表</div>
                        <svg viewBox="0 0 560 175" class="exam-svg" aria-label="ルータ接続図と転送表">
                            <rect x="2" y="2" width="556" height="171" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <line x1="78" y1="62" x2="150" y2="62" stroke="#94A3B8" stroke-width="3"/>
                            <line x1="210" y1="62" x2="290" y2="62" stroke="#F43F5E" stroke-width="3.5" stroke-dasharray="6,4"/>
                            <line x1="350" y1="62" x2="430" y2="62" stroke="#38BDF8" stroke-width="3"/>
                            <line x1="485" y1="62" x2="520" y2="62" stroke="#22C55E" stroke-width="3"/>
                            <path d="M214,44 Q250,18 286,44" fill="none" stroke="#F43F5E" stroke-width="2.2"/>
                            <path d="M286,80 Q250,104 214,80" fill="none" stroke="#F43F5E" stroke-width="2.2"/>
                            <text x="250" y="25" text-anchor="middle" fill="#FDA4AF" font-size="11" font-weight="900">往復ループ!</text>
                            <rect x="14" y="42" width="66" height="40" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
                            <text x="47" y="59" text-anchor="middle" fill="#E0F2FE" font-size="11" font-weight="900">LAN1</text>
                            <text x="47" y="73" text-anchor="middle" fill="#94A3B8" font-size="9">送信元PC</text>
                            <rect x="150" y="40" width="60" height="44" rx="10" fill="#0EA5E9"/>
                            <text x="180" y="67" text-anchor="middle" fill="#0B132B" font-size="15" font-weight="900">R1</text>
                            <rect x="290" y="40" width="60" height="44" rx="10" fill="#F43F5E"/>
                            <text x="320" y="67" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">R2</text>
                            <rect x="430" y="40" width="56" height="44" rx="10" fill="#22C55E"/>
                            <text x="458" y="67" text-anchor="middle" fill="#0B132B" font-size="15" font-weight="900">R3</text>
                            <rect x="498" y="34" width="54" height="56" rx="8" fill="#1E293B" stroke="#22C55E" stroke-width="2"/>
                            <text x="525" y="53" text-anchor="middle" fill="#DCFCE7" font-size="10" font-weight="900">LAN3</text>
                            <text x="525" y="67" text-anchor="middle" fill="#86EFAC" font-size="8.5">.30.0/24</text>
                            <text x="525" y="80" text-anchor="middle" fill="#FACC15" font-size="8.5">宛先.30.5</text>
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
                    <p>図2の状態でLAN1のPCから <code>192.168.30.5</code> 宛てのパケットを送出すると、R1からR2へ渡されたパケットが再びR1へ送り返され、最終的にIPヘッダの生存時間（TTL）が 0 になって破棄されてしまう。たこ焼きさんは原因箇所を特定し、1台のルータの転送表を修正して通信を復旧させた。</p>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【カ】【キ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問4　自動ドア制御の複合論理回路とアクセシビリティ配慮UI</h4>
                    <p>電気・設備担当の<strong>おにぎりさん</strong>は、文化祭の貴重品倉庫に取り付ける自動ドア制御回路（<strong>図3</strong>）を設計した。この回路には3つの2進入力（<code>0</code> または <code>1</code>）があり、それぞれ <code>L</code> は鍵ロック信号（施錠中=<code>1</code>、解錠中=<code>0</code>）、<code>A</code> は倉庫内側の人感センサー（検知=<code>1</code>、未検知=<code>0</code>）、<code>B</code> は緊急解除ボタン（押下=<code>1</code>、未押下=<code>0</code>）を表す。出力 <code>Y</code> が <code>1</code> のときドアが開き、<code>0</code> のとき閉じたままとなる。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>夜間に防犯用の鍵ロックが掛かっている状態（<code>L = 1</code>）では、誤って人感センサーが反応したり誰かが緊急ボタンを押したりしても、絶対にドアが開かない安全設計にしたいんです。逆に解錠中（<code>L = 0</code>）であれば、人感センサーか緊急ボタンのどちらか一方でも <code>1</code> になれば開くように図3の3つの論理ゲートを組み合わせました。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>なるほど、入力 <code>(L, A, B)</code> の組合せは全部で <code>2³ = 8</code> 通りあるね。それぞれの入力に対してNOTゲート、ORゲート、ANDゲートの出力を順に追って、ドアが開く（<code>Y = 1</code> になる）組合せが何通りあるか真理値表で確かめてみよう。それから、文化祭のWeb予約フォームについても、画面を見ることが難しい利用者（スクリーンリーダと呼ばれる音声読み上げソフトを使う利用者）や色覚特性の多様な利用者にも迷わず操作できるユニバーサルデザインの観点で見直しておこう。</span></div>
                    </div>
                    <div class="svg-frame">
                        <div class="fig-cap">図3：自動ドア制御の複合論理回路（出力 Y = 1 でドアが開く）</div>
                        <svg viewBox="0 0 500 160" class="exam-svg" aria-label="複合論理回路図">
                            <rect x="2" y="2" width="496" height="156" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <text x="28" y="42" fill="#F472B6" font-size="15" font-weight="900">L (施錠)</text>
                            <text x="28" y="96" fill="#38BDF8" font-size="15" font-weight="900">A (検知)</text>
                            <text x="28" y="134" fill="#A3E635" font-size="15" font-weight="900">B (緊急)</text>
                            <line x1="100" y1="37" x2="170" y2="37" stroke="#F472B6" stroke-width="3"/>
                            <line x1="100" y1="91" x2="175" y2="91" stroke="#38BDF8" stroke-width="3"/>
                            <line x1="100" y1="129" x2="175" y2="129" stroke="#A3E635" stroke-width="3"/>
                            <polygon points="170,21 170,53 206,37" fill="#1E293B" stroke="#F472B6" stroke-width="2.5"/>
                            <circle cx="212" cy="37" r="5" fill="#0B132B" stroke="#F472B6" stroke-width="2.5"/>
                            <text x="186" y="15" text-anchor="middle" fill="#F9A8D4" font-size="11" font-weight="800">NOT</text>
                            <path d="M170,79 Q184,110 170,141 L202,141 Q232,141 244,110 Q232,79 202,79 Z" fill="#1E293B" stroke="#38BDF8" stroke-width="2.5"/>
                            <text x="205" y="114" text-anchor="middle" fill="#E0F2FE" font-size="12" font-weight="900">OR</text>
                            <polyline points="217,37 285,37 285,62 320,62" fill="none" stroke="#F472B6" stroke-width="3"/>
                            <polyline points="244,110 285,110 285,88 320,88" fill="none" stroke="#38BDF8" stroke-width="3"/>
                            <path d="M320,48 L356,48 A27,27 0 0,1 356,102 L320,102 Z" fill="#1E293B" stroke="#FACC15" stroke-width="2.5"/>
                            <text x="346" y="79" text-anchor="middle" fill="#FEF08A" font-size="12" font-weight="900">AND</text>
                            <line x1="383" y1="75" x2="435" y2="75" stroke="#FACC15" stroke-width="3.5"/>
                            <text x="444" y="80" fill="#FACC15" font-size="16" font-weight="900">Y</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ク】【ケ】【コ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q1_1',
                    label: 'ア',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第1章：著作権・肖像権・生成AI',
                    prompt: '問1の下線部(a)（相談 C-01・C-02）に関する次の記述 a・b の正誤の組合せとして正しいものを選べ。',
                    statements: {
                        a: '他人の文章を適法に引用するには、自分の文章が「主」・引用部分が「従」の主従関係を保ち、引用部分を明確に区別して出所を明示する必要がある。',
                        b: '営利を目的としない文化祭の公式Webサイトであれば、商業サイトの写真や通行人の顔が鮮明に映った写真を本人の許諾なく公開しても権利侵害にならない。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（適法な引用の要件：公表済み・公正な慣行・主従関係・明確な区分・出所明示）。b は誤（非営利であってもWeb公開＝公衆送信の無断転載は著作権侵害、通行人の鮮明な顔公開は肖像権侵害となる）。',
                    reviewApp: { title: '知財鑑定ラボ 著作権とCCライセンス工房', url: `${GH_BASE}/joho1-ch1-ip-copyright/` }
                },
                {
                    id: 'q1_2',
                    label: 'イ',
                    points: 2,
                    unit: '第5章：マルウェア初動・ソーシャルエンジニアリング',
                    prompt: '下線部(b)（相談 C-03 の最優先初動対応）と、C-04 のように電話等で人の心理を突いて機密情報を聞き出す手口の名称の組合せを選べ。',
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
                    points: 2,
                    unit: '第3章：ハフマン符号化・ビット削減計算',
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
                    format: 'vocab6',
                    unit: '第3章：ハフマン符号列の一意復号',
                    prompt: '表1と図1のハフマン符号を用いて作成されたビット列 1011001110 を左から順に復号した4文字の文字列として正しいものを、次の語群から選べ。',
                    opts: [
                        'BCAE',
                        'BCAD',
                        'CBAD',
                        'BACE',
                        'BDCE',
                        'BAEC'
                    ],
                    ans: 0,
                    explain: '接頭語条件により左から一意に区切ると「10(B)」「110(C)」「0(A)」「1110(E)」となり、復号結果は BCAE である！D(1111)とE(1110)の末尾1ビットの見間違いに要注意。',
                    reviewApp: { title: 'ゲノム文字列圧縮と脱力バイオラボ', url: `${GH_BASE}/joho1-ch3-genome-compress/` }
                },
                {
                    id: 'q1_5',
                    label: 'オ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第3章：音のデジタル化（PCM計算）',
                    prompt: 'ペンギンさんが標本化周波数 20,000 Hz、量子化ビット数 16 bit、ステレオ（2チャネル）で 10 秒間録音した非圧縮音声のデータ量（1 KB = 1,000 B）を次の語群から選べ。',
                    opts: [
                        '800 KB',
                        '400 KB',
                        '1,600 KB',
                        '6,400 KB',
                        '320 KB',
                        '200 KB'
                    ],
                    ans: 0,
                    explain: '20,000 [Hz] × 16 [bit] × 2 [ch] × 10 [秒] = 6,400,000 bit。バイト変換で ÷8 すると 800,000 B = 800 KB！ステレオの「×2」忘れ（400 KB）や「÷8」忘れ（6,400 KB）が共通テストの定番トラップ。',
                    reviewApp: { title: '音のデジタル化とPCM脱力DJブース', url: `${GH_BASE}/joho1-ch3-pcm-dj/` }
                },
                {
                    id: 'q1_6',
                    label: 'カ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第5章：Webアクセスログ・HTTPステータス',
                    prompt: '表2のWebサーバアクセスログから読み取れる事実に関する次の記述 a・b の正誤の組合せとして正しいものを選べ。',
                    statements: {
                        a: 'WebブラウザはHTMLファイルを取得する前に、外部CSSファイルと画像ファイルを先に取得して画面を構成している。',
                        b: 'poster.png の応答コード 404 はファイルが見つからないことを示し、/api/vote の 500 はサーバ内部エラーを示す。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 2,
                    explain: 'a は誤（ブラウザは最初に HTML を 200 OK で取得・解析してから、そこに記述された外部 CSS や画像を要求する）。b は正（404 Not Found はファイル未発見、500 Internal Server Error はサーバ側プログラムの内部障害）。',
                    reviewApp: { title: 'DNSとIPアドレス案内所', url: `${GH_BASE}/joho1-ch5-dns-ip-lab/` }
                },
                {
                    id: 'q1_7',
                    label: 'キ',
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
                    id: 'q1_8',
                    label: 'ク',
                    points: 2,
                    unit: '第3章：複合論理回路・論理式',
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
                    id: 'q1_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第3章：論理回路の具体的動作検証',
                    prompt: '図3の回路に対し、入力 ① (L=1, A=1, B=1) および ② (L=0, A=0, B=1) をそれぞれ与えたときの出力 Y の組合せとして正しいものを選べ。',
                    opts: [
                        '① Y = 0（閉） ／ ② Y = 1（開）',
                        '① Y = 1（開） ／ ② Y = 1（開）',
                        '① Y = 1（開） ／ ② Y = 0（閉）',
                        '① Y = 0（閉） ／ ② Y = 0（閉）'
                    ],
                    ans: 0,
                    explain: '① L=1 のとき NOT L = 0 なので AND の出力は必ず Y=0（施錠優先の安全設計）。② L=0, A=0, B=1 のとき NOT L = 1 かつ (A OR B) = 1 なので Y=1（開）となる！',
                    reviewApp: { title: '論理回路と真理値表・ベン図の電脳キッチン', url: `${GH_BASE}/joho1-ch3-adder-kitchen/` }
                },
                {
                    id: 'q1_10',
                    label: 'コ',
                    points: 2,
                    multi: 2,
                    unit: '第2章：UI/UX・アクセシビリティ(UD)',
                    prompt: '視覚障害のある利用者（スクリーンリーダ利用）や色覚特性の多様な利用者にも配慮したWeb予約フォームの改善策として適切なものを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        '画像ボタンには内容を伝える代替テキスト（alt属性）を設定し、エラー箇所は色だけでなく文言やアイコンでも明示する。',
                        '読み上げ速度を上げるため、見出しタグを使わずすべての文字を1枚のJPEG画像にまとめて貼り付ける。',
                        '入力必須項目は「赤い枠の欄」と色だけで案内し、テキストによるラベル表記や説明文を省く。',
                        '見出しタグや入力ラベルをHTMLで正しく構造化し、マウスが使えない場合でもキーボードだけで操作できるようにする。',
                        'すべての操作ガイドをマウスカーソルを重ねたときだけ一瞬表示されるツールチップのみに統一する。'
                    ],
                    ans: [0, 3],
                    explain: 'スクリーンリーダ対応とユニバーサルデザインの2本柱は「① 画像への alt 属性＆色以外の情報（文言・アイコン）併用」と「② 適切なHTML構造化（見出し・ラベル）＆キーボード操作対応」！文字の画像化や色のみ依存・マウス専用設計はすべてNG。',
                    reviewApp: { title: '真・クソUI病棟 ＆ 宇宙UDクリニック', url: `${GH_BASE}/joho1-ch2-ui-ud/` }
                }
            ]
        },

        // ====================================================================
        // 第2問（30点＝A 15点 + B 15点・全14空欄）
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
                    <span class="exam-tag">第2問 A（配点 15点）：学食モバイル注文システムのデータベース設計・排他制御・UTF-8復号</span>
                    <p>次の文章を読み、後の問い（【ア】〜【キ】）に答えよ。ある高校の食堂「コタツ食堂」では、昼休みの食券販売機の混雑を解消するため、生徒が自分のスマートフォンから事前に注文・決済し、受取口で二次元コードを提示して料理を受け取るモバイル注文システムを刷新している。店長の<strong>ちくわさん</strong>とシステム委員の<strong>バナナさん</strong>は、試作段階で見つかったデータ管理上の課題を先生と整理している。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　非正規表の課題とリレーショナルデータベースの正規化</h4>
                    <p>試作システムでは最初、すべての注文履歴を<strong>表A-1</strong>のように1枚の「注文一覧表」へまとめて記録していた。しかし1週間ほど試験運用したところ、値上げやメニュー名称の変更を行うたびに金額の食い違いが多発し、新メニューを登録しようとしても誰かが1回注文するまで表に書き込めないなど、運用上の不都合が次々と表面化した。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">バナナさん：</span><span>表A-1を見ると、「M01：虚無うどん（350円）」という商品情報が注文O01とO03の両方に重複して記録されていますし、生徒「S101：バナナ」の名前も何度も登場しています。もし来週から虚無うどんを380円へ改定することになったら、表A-1のままではどうなってしまうのでしょうか。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>まさにそこが<strong>非正規表</strong>のまま運用する最大の落とし穴だね。データの重複がある表で更新・追加・削除を行うと矛盾が生じやすい（更新時異常）。そこで、重複をなくして1つの事実を1箇所だけで管理できるように、関連する項目ごとに表を分割する<strong>正規化</strong>を行い、<strong>図A-1</strong>のような「生徒表」「注文表」「商品表」の3テーブル構成へ設計し直したんだ。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ちくわ店長：</span><span>表を3つに分けると、「注文O01を誰が何を頼んだか」を一覧で確認したいときはどうするんだい？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そこで重要になるのが、各表の行を一意に識別する<strong>主キー（PK）</strong>と、別の表の主キーを参照して紐づける<strong>外部キー（FK）</strong>だよ。例えば、1人の生徒は何度も注文できる（1対多）から、注文表の中に生徒表の主キーを持たせておけば、必要なときに表どうしを結合して生徒氏名や商品名・単価を正確に呼び出せるんだ。</span></div>
                    </div>

                    <div class="fig-cap">表A-1：改善前の「注文一覧表」（1つの表に生徒・商品・注文がすべて混在）</div>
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
                        <div class="fig-cap">図A-1：正規化後のテーブル設計（ER関連図：PK=主キー、FK=外部キー）</div>
                        <svg viewBox="0 0 560 152" class="exam-svg" aria-label="正規化後の3テーブルER図">
                            <rect x="2" y="2" width="556" height="148" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <rect x="16" y="24" width="142" height="102" rx="8" fill="#111827" stroke="#38BDF8" stroke-width="2"/>
                            <rect x="16" y="24" width="142" height="28" rx="8" fill="#0284C7"/>
                            <text x="87" y="43" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">生徒表</text>
                            <text x="28" y="74" fill="#FACC15" font-size="12" font-weight="800">🔑 生徒ID (PK)</text>
                            <text x="28" y="98" fill="#E2E8F0" font-size="12">生徒氏名</text>
                            <rect x="206" y="18" width="150" height="114" rx="8" fill="#111827" stroke="#F472B6" stroke-width="2"/>
                            <rect x="206" y="18" width="150" height="28" rx="8" fill="#DB2777"/>
                            <text x="281" y="37" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">注文表</text>
                            <text x="218" y="66" fill="#FACC15" font-size="12" font-weight="800">🔑 注文ID (PK)</text>
                            <text x="218" y="87" fill="#38BDF8" font-size="12" font-weight="800">🔗 生徒ID (FK)</text>
                            <text x="218" y="106" fill="#A3E635" font-size="12" font-weight="800">🔗 商品ID (FK)</text>
                            <text x="218" y="124" fill="#E2E8F0" font-size="12">数量</text>
                            <rect x="404" y="18" width="142" height="114" rx="8" fill="#111827" stroke="#A3E635" stroke-width="2"/>
                            <rect x="404" y="18" width="142" height="28" rx="8" fill="#65A30D"/>
                            <text x="475" y="37" text-anchor="middle" fill="#0B132B" font-size="13" font-weight="900">商品表</text>
                            <text x="416" y="66" fill="#FACC15" font-size="12" font-weight="800">🔑 商品ID (PK)</text>
                            <text x="416" y="87" fill="#E2E8F0" font-size="12">商品名</text>
                            <text x="416" y="106" fill="#E2E8F0" font-size="12">単価</text>
                            <text x="416" y="124" fill="#E2E8F0" font-size="12">在庫数</text>
                            <line x1="158" y1="74" x2="206" y2="82" stroke="#38BDF8" stroke-width="2.5"/>
                            <text x="172" y="68" fill="#38BDF8" font-size="11" font-weight="900">1 : 多</text>
                            <line x1="356" y1="100" x2="404" y2="66" stroke="#A3E635" stroke-width="2.5"/>
                            <text x="366" y="75" fill="#A3E635" font-size="11" font-weight="900">多 : 1</text>
                        </svg>
                    </div>

                    <h4 style="margin-top:14px;">問2　同時注文の在庫不整合とUTF-8 3バイト文字の復号・二次元コード</h4>
                    <p>正規化を終えてホッとした矢先、昼休みの12時ちょうどに限定メニュー「特大たこ焼き（残り在庫1個）」へ2人の生徒（端末A・端末B）がほぼ同時に注文ボタンを押したところ、<strong>表A-2</strong>の順序でデータベースへの読書きが割り込み、在庫が1個しかないのに2人分の注文が確定してしまう「二重販売事故」が発生した。データベースでは、一連の「在庫確認→減算→注文登録」のまとまりを<strong>トランザクション</strong>として扱い、同時実行による矛盾を防ぐ仕組みが不可欠である。</p>
                    <div class="fig-cap" style="margin-top:8px;">表A-2：同時注文による在庫更新トラブルのタイムライン（残り在庫1個の限定商品）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>時刻</th><th>端末A の処理</th><th>端末B の処理</th><th>DB上の在庫数</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>12:00.01</td><td>商品表から在庫数 <code>1</code> を読み込む</td><td>（待機）</td><td>1</td></tr>
                            <tr><td>12:00.02</td><td>（在庫 1 &gt;= 1 を確認し 1 − 1 = 0 を計算中）</td><td>商品表から在庫数 <code>1</code> を読み込む</td><td>1</td></tr>
                            <tr><td>12:00.04</td><td>在庫数 <code>0</code> を書き込む（注文確定）</td><td>（在庫 1 &gt;= 1 を確認し 1 − 1 = 0 を計算中）</td><td>0</td></tr>
                            <tr><td>12:00.05</td><td>完了</td><td>在庫数 <code>0</code> を書き込む（二重確定!）</td><td>0（実在庫不足）</td></tr>
                        </tbody>
                    </table>

                    <p style="margin-top:10px;">また、学食データベースに保存された日本語メニュー名の文字データを保守点検したところ、UTF-8形式で符号化された3バイトの16進バイト列 <code>E6 83 85</code> が記録されていた。UTF-8の3バイト文字は<strong>表A-3</strong>のテンプレート <code>1110xxxx 10xxxxxx 10xxxxxx</code> に従って符号化されており、各バイトの先頭にある制御ビット（1バイト目の上位4ビット <code>1110</code>、2・3バイト目の上位2ビット <code>10</code>）を取り除いた残りの <code>4 + 6 + 6 = 16</code> ビットを左から順に連結し、4ビットごとに16進数4桁へ直すと元のUnicodeコードポイント（<code>U+XXXX</code>）を復元できる。さらに受取口では、注文番号を1次元バーコードではなく二次元コード（QRコード）で提示する方式を採用することにした。</p>

                    <div class="fig-cap" style="margin-top:8px;">表A-3：UTF-8 3バイト文字の復号規則と対象データ（16進数表記）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>項目</th><th>1バイト目</th><th>2バイト目</th><th>3バイト目</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>UTF-8 形式</td><td><code>1110xxxx</code>（下4bit抽出）</td><td><code>10xxxxxx</code>（下6bit抽出）</td><td><code>10xxxxxx</code>（下6bit抽出）</td></tr>
                            <tr><td>格納データ（16進）</td><td><code>E6</code></td><td><code>83</code></td><td><code>85</code></td></tr>
                        </tbody>
                    </table>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】【エ】【オ】【カ】【キ】</strong> に解答せよ。</p>
                </div>

                <div class="exam-lead-box" style="margin-top:18px;">
                    <span class="exam-tag">第2問 B（配点 15点）：学園祭キッチンカーの在庫・補充シミュレーションと対照実験</span>
                    <p>次の文章を読み、後の問い（【ク】〜【セ】）に答えよ。文化祭で「虚無バナナクレープ号」を出店する<strong>バナナさん</strong>は、昨年の出店で昼頃に材料切れ（品切れ）を起こした一方、夕方には生地を大量に余らせて廃棄してしまった反省から、<strong>ペンギンさん</strong>と一緒に1時間目〜5時間目（計5時間）の在庫推移を予測するコンピュータシミュレーションを作成することにした。</p>
                </div>

                <div class="sub-block">
                    <p>バナナさんたちは昨年の来客記録を分析し、1時間あたりの注文数 <code>D</code> は一定ではなく時間帯ごとに確率的に変動すると考えた。そこで、初期在庫を <strong>10個</strong> とし、各時間帯（1時間目〜5時間目）の処理手順を次の<strong>【シミュレーション規則】</strong>のとおりモデル化した。</p>
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">📋 【シミュレーション規則】（1回＝5時間営業のモデル）</div>
                        <ol>
                            <li><strong>乱数による注文数 <code>D</code> の決定</strong>：各時間帯の開始時に、<code>0〜9</code> の整数が等確率（各0.1）で出る一様乱数 <code>r</code> を1つ生成する。<code>r</code> が <code>0〜2</code>（確率 0.3）なら <code>D = 2</code> 個、<code>3〜6</code>（確率 0.4）なら <code>D = 4</code> 個、<code>7〜9</code>（確率 0.3）なら <code>D = 6</code> 個の注文が発生する。</li>
                            <li><strong>販売処理と品切れ記録</strong>：開始時在庫が <code>D</code> 以上であれば <code>販売後在庫 = 開始時在庫 − D</code>（不足数 0）とする。開始時在庫が <code>D</code> 未満であれば、在庫をすべて売り切って <code>販売後在庫 = 0</code> とし、不足数 <code>D − 開始時在庫</code> を記録するとともに「品切れ回数」を1増やす。</li>
                            <li><strong>時間帯終了時の補充判定</strong>：1〜4時間目の販売後在庫が<strong>発注基準 <code>L</code> 以下</strong>であれば、次の時間帯の開始までに<strong>補充量 <code>Q</code> 個</strong>を追加する（<code>次時間開始在庫 = 販売後在庫 + Q</code>）。販売後在庫が <code>L</code> より大きければ補充は行わない。なお、5時間目の営業終了後は補充を行わず、残った在庫はすべて「最終廃棄数」とする。</li>
                        </ol>
                    </div>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">バナナさん：</span><span>まず基本案として <code>L = 3, Q = 6</code> に設定し、乱数列 <code>r = [8, 5, 1, 9, 4]</code> で手計算トレース（<strong>表B-1</strong>）をしてルールを確かめてみよう。1時間目は初期在庫10個に対して <code>r = 8</code>（注文6個）だから販売後在庫は4個。これは <code>L = 3</code> より大きいので補充なしだね。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">ペンギンさん：</span><span>続く2時間目は開始在庫4個で <code>r = 5</code>（注文4個）だから、ちょうど手元の在庫を使い切る場面だね。このとき「品切れ」になるのか、終了時の補充はどう判定されて3時間目が何個から始まるのかを、まず規則に照らして確かめよう（<strong>【ケ】</strong>）。3時間目（<code>r = 1</code>）は注文2個で在庫が4個残る（補充なし）ね。じゃあ、続く4時間目（<code>r = 9</code>）の不足数と、5時間目（<code>r = 4</code>）終了後の最終廃棄数はいくつになるかな（<strong>【コ】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>手計算で確認できたら、今度はプログラムで100回ずつ試行を繰り返して平均をとってみよう（<strong>図B-1</strong>）。ここで大事なのが「<strong>どの条件変更がどの効果を生んだのか</strong>」を正しく切り分けることだよ。もし発注基準 <code>L</code> と補充量 <code>Q</code> の両方を同時に変えた結果だけを見ても、どちらのおかげで品切れが減ったのか判断できないからね。条件①（基準：<code>L=3, Q=6</code>）に対して、<code>L</code> だけを変えた条件②（<code>L=5, Q=6</code>）と、<code>Q</code> だけを変えた条件③（<code>L=3, Q=10</code>）を比べて考察してみよう。</span></div>
                    </div>

                    <div class="fig-cap">表B-1：基本案（<code>L = 3, Q = 6</code>）での5時間手計算トレース（乱数列 <code>r = [8, 5, 1, 9, 4]</code>）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>時間帯</th><th>乱数 r</th><th>注文 D</th><th>開始在庫</th><th>販売後在庫</th><th>不足数</th><th>終了時補充(L&lt;=3)</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>1時間目</td><td>8</td><td>6</td><td>10</td><td>4</td><td>0</td><td>なし</td></tr>
                            <tr><td>2時間目</td><td>5</td><td>4</td><td>4</td><td>0</td><td>0</td><td><strong>[ ? (【ケ】) ]</strong></td></tr>
                            <tr><td>3時間目</td><td>1</td><td>2</td><td>（【ケ】の結果）</td><td>4</td><td>0</td><td>なし</td></tr>
                            <tr><td>4時間目</td><td>9</td><td>6</td><td>4</td><td>0</td><td><strong>[ ? (【コ】) ]</strong></td><td>+6（次開始 6）</td></tr>
                            <tr><td>5時間目</td><td>4</td><td>4</td><td>6</td><td><strong>[ ? (【コ】) ]</strong></td><td>0</td><td>（最終終了）</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:10px;">
                        <div class="fig-cap">図B-1：各条件での100回試行シミュレーション結果（平均品切れ回数 vs 平均廃棄数）</div>
                        <svg viewBox="0 0 560 198" class="exam-svg" aria-label="シミュレーション比較棒グラフ">
                            <rect x="2" y="2" width="556" height="194" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <text x="140" y="24" text-anchor="middle" fill="#FDA4AF" font-size="12.5" font-weight="900">平均品切れ回数（低いほど良い）</text>
                            <line x1="36" y1="150" x2="255" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="36" y1="36" x2="36" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="36" y1="50" x2="255" y2="50" stroke="#334155" stroke-dasharray="4,4"/>
                            <text x="30" y="54" text-anchor="end" fill="#94A3B8" font-size="10">1.0</text>
                            <text x="30" y="104" text-anchor="end" fill="#94A3B8" font-size="10">0.5</text>
                            <text x="30" y="153" text-anchor="end" fill="#94A3B8" font-size="10">0</text>
                            <rect x="56" y="65" width="46" height="85" rx="4" fill="#F43F5E"/>
                            <text x="79" y="59" text-anchor="middle" fill="#FECDD3" font-size="11" font-weight="900">0.85回</text>
                            <text x="79" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件①</text>
                            <text x="79" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=6</text>
                            <rect x="124" y="128" width="46" height="22" rx="4" fill="#22C55E"/>
                            <text x="147" y="121" text-anchor="middle" fill="#BBF7D0" font-size="11" font-weight="900">0.22回</text>
                            <text x="147" y="167" text-anchor="middle" fill="#FACC15" font-size="10" font-weight="900">条件②</text>
                            <text x="147" y="181" text-anchor="middle" fill="#FEF08A" font-size="9">L=5,Q=6</text>
                            <rect x="192" y="102" width="46" height="48" rx="4" fill="#38BDF8"/>
                            <text x="215" y="95" text-anchor="middle" fill="#BAE6FD" font-size="11" font-weight="900">0.48回</text>
                            <text x="215" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件③</text>
                            <text x="215" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=10</text>

                            <text x="415" y="24" text-anchor="middle" fill="#FACC15" font-size="12.5" font-weight="900">平均廃棄数（目標：4.0個未満）</text>
                            <line x1="305" y1="150" x2="538" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="305" y1="36" x2="305" y2="150" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="305" y1="86" x2="538" y2="86" stroke="#FACC15" stroke-width="1.5" stroke-dasharray="5,4"/>
                            <text x="299" y="90" text-anchor="end" fill="#FACC15" font-size="10" font-weight="800">4.0</text>
                            <text x="299" y="58" text-anchor="end" fill="#94A3B8" font-size="10">6.0</text>
                            <text x="299" y="153" text-anchor="end" fill="#94A3B8" font-size="10">0</text>
                            <rect x="328" y="112" width="46" height="38" rx="4" fill="#94A3B8"/>
                            <text x="351" y="106" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="900">2.4個</text>
                            <text x="351" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件①</text>
                            <text x="351" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=6</text>
                            <rect x="398" y="92" width="46" height="58" rx="4" fill="#22C55E"/>
                            <text x="421" y="81" text-anchor="middle" fill="#BBF7D0" font-size="11" font-weight="900">3.6個</text>
                            <text x="421" y="167" text-anchor="middle" fill="#FACC15" font-size="10" font-weight="900">条件②</text>
                            <text x="421" y="181" text-anchor="middle" fill="#FEF08A" font-size="9">L=5,Q=6</text>
                            <rect x="468" y="57" width="46" height="93" rx="4" fill="#FB923C"/>
                            <text x="491" y="51" text-anchor="middle" fill="#FED7AA" font-size="11" font-weight="900">5.8個</text>
                            <text x="491" y="167" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="800">条件③</text>
                            <text x="491" y="181" text-anchor="middle" fill="#94A3B8" font-size="9">L=3,Q=10</text>
                        </svg>
                    </div>
                    <p>なお、模擬店の運営方針として「1日あたりの平均廃棄数を <strong>4.0個未満</strong> に抑えること」を必須条件とし、その範囲内で平均品切れ回数をできる限り小さくする設定を採用したいと考えている。また、バナナさんたちは試行回数を10回から1,000回へ増やした場合の結果の安定性と、このモデルを現実の文化祭当日に適用する際の限界についても検討した。</p>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ク】【ケ】【コ】【サ】【シ】【ス】【セ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q2_1',
                    label: 'ア',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第5章：RDB正規化・更新時異常',
                    prompt: '改善前の非正規表（表A-1）と正規化後の設計（図A-1）に関する次の記述 a・b の正誤の組合せとして正しいものを選べ。',
                    statements: {
                        a: '表A-1のまま運用すると、商品単価を改定する際に同じ商品の全注文行を書き換える必要があり、修正漏れによるデータの不整合（更新時異常）が起きやすい。',
                        b: '図A-1のように生徒表・商品表・注文表へ分割して主キーと外部キーで関連づけることで、単価や氏名の重複管理をなくし一貫性を保てる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 0,
                    explain: 'a・b ともに正！1つの表に商品名や単価を重複格納すると単価変更時の修正漏れ（更新時異常）が起きる。第3正規化により表を分割しキーで結合する設計がデータベースの基本。',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_2',
                    label: 'イ',
                    points: 2,
                    unit: '第5章：主キー・外部キー設計',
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
                    label: 'ウ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第5章：リレーショナルDBの表結合・集計',
                    prompt: '図A-1の3テーブルから外部キーを使って表A-1相当の一覧を再構成する操作の名称と、生徒 S101（バナナ）の注文合計金額の組合せを次の語群から選べ。',
                    opts: [
                        '590 円 ／ 結合（JOIN）',
                        '470 円 ／ 結合（JOIN）',
                        '940 円 ／ 射影（PROJECTION）',
                        '590 円 ／ 選択（SELECTION）',
                        '590 円 ／ 射影（PROJECTION）',
                        '470 円 ／ 選択（SELECTION）'
                    ],
                    ans: 0,
                    explain: '複数の表を共通のキー項目で繋ぎ合わせる操作を「結合（JOIN）」という。表A-1より S101 の注文は O01（350×1=350円）＋ O02（120×2=240円）＝ 590円！数量2の掛け忘れ（470円）に要注意。',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_4',
                    label: 'エ',
                    points: 2,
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
                    id: 'q2_5',
                    label: 'オ',
                    points: 2,
                    unit: '第3章：UTF-8 可変長バイト数＆有効ビット数',
                    prompt: 'UTF-8（半角英数1B・日本語漢字3B）でメニュー略称「A1情」（半角英数2字＋漢字1字）を保存した総バイト数と、表A-3の3バイト形式でコードポイント本体に使える有効ビット総数の組合せを選べ。',
                    opts: [
                        '合計 5 バイト ／ 有効 16 ビット',
                        '合計 6 バイト ／ 有効 24 ビット',
                        '合計 5 バイト ／ 有効 24 ビット',
                        '合計 3 バイト ／ 有効 16 ビット'
                    ],
                    ans: 0,
                    explain: '「A1情」は 1B×2 ＋ 3B×1 ＝ 5バイト。また3バイト形式 1110xxxx 10xxxxxx 10xxxxxx から制御ビットを除いた有効ビット数は 4＋6＋6 ＝ 16ビットである！',
                    reviewApp: { title: '文字のデジタル化と脱力文字化け探偵局', url: `${GH_BASE}/joho1-ch3-mojibake/` }
                },
                {
                    id: 'q2_6',
                    label: 'カ',
                    points: 3,
                    format: 'vocab6',
                    unit: '第3章：UTF-8 3バイト復号計算',
                    prompt: '表A-3のUTF-8 3バイト列 E6 83 85（16進）から制御ビットを除いて16ビット連結し、復元されるUnicodeコードポイントを次の語群から選べ。',
                    opts: [
                        'U+60C5（取り出した16bit：0110 0000 1100 0101）',
                        'U+6835（取り出した16bit：0110 1000 0011 0101）',
                        'U+E683（取り出した16bit：1110 0110 1000 0011）',
                        'U+6385（取り出した16bit：0110 0011 1000 0101）',
                        'U+6085（取り出した16bit：0110 0000 1000 0101）',
                        'U+6C05（取り出した16bit：0110 1100 0000 0101）'
                    ],
                    ans: 0,
                    explain: 'E6 = 1110 0110（下4bit: 0110）、83 = 1000 0011（下6bit: 000011）、85 = 1000 0101（下6bit: 000101）。連結すると 0110 0000 1100 0101 → 4bitずつ16進数にして U+60C5（文字「情」）！',
                    reviewApp: { title: '文字のデジタル化と脱力文字化け探偵局', url: `${GH_BASE}/joho1-ch3-mojibake/` }
                },
                {
                    id: 'q2_7',
                    label: 'キ',
                    points: 2,
                    multi: 2,
                    unit: '第3章：二次元コードと情報量・誤り訂正',
                    prompt: '受取確認に1次元バーコードではなく二次元コード（QRコード）を採用する情報処理上の特徴・利点として適切なものを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        '縦横の2方向に白黒セルを配置できるため、1次元バーコードに比べて同じ面積に桁違いの情報量を格納できる。',
                        '光の反射を使わず無線電波で自動送信されるため、カメラをかざさずに離れた場所から注文番号を読み取れる。',
                        '誤り訂正符号を組み込んでいるため、印刷の一部が汚れたり欠けたりしても元のデータを自動的に復元できる。',
                        '情報を常に非可逆圧縮して格納するため、文字数がどれだけ増えても画像のマス目数（バージョン）は一切増えない。',
                        '公開鍵暗号を標準で内蔵しているため、専用の復号鍵を持たない一般のスマートフォンカメラでは一切読み取れない。'
                    ],
                    ans: [0, 2],
                    explain: '二次元コードの2大特徴は「① 縦横2次元配置による高密度な情報格納」と「② リード・ソロモン符号による誤り訂正機能（最大約30%欠損まで復元可能）」！電波通信（NFC/RFID）との混同に注意。',
                    reviewApp: { title: '7セグメントLED電光修理工房', url: `${GH_BASE}/joho1-ch3-7seg-repair/` }
                },
                {
                    id: 'q2_8',
                    label: 'ク',
                    points: 2,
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
                    id: 'q2_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第6章：補充条件の境界判定トレース',
                    prompt: '表B-1（L = 3, Q = 6）の2時間目（開始在庫4・注文4）終了時における補充判定の理由と、3時間目開始在庫の組合せとして正しいものを選べ。',
                    opts: [
                        '販売後在庫 0 が L=3 以下のため補充され、3時間目開始在庫は 6 個',
                        '販売後在庫 0 は品切れとみなされるため補充され、3時間目開始在庫は 10 個',
                        '販売後在庫 0 が L=3 未満でないため補充されず、3時間目開始在庫は 0 個',
                        '販売後在庫 4 が L=3 を超えるため補充されず、3時間目開始在庫は 4 個'
                    ],
                    ans: 0,
                    explain: '開始在庫4に対して注文4なのでちょうど売り切れ（不足数0＝品切れではない）。販売後在庫 0 は発注基準 L=3 以下なので Q=6 個が補充され、3時間目開始在庫は 0+6 = 6個となる。',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_10',
                    label: 'コ',
                    points: 2,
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
                    id: 'q2_11',
                    label: 'サ',
                    points: 2,
                    unit: '第6章：条件変更時の手計算シミュレーション比較',
                    prompt: '表B-1と同じ乱数列 r = [8, 5, 1, 9, 4] を使い、設定だけを条件②（L = 5, Q = 6）へ変えて5時間トレースしたとき、1時間目終了時の補充有無と4時間目の品切れ発生の組合せを選べ。',
                    opts: [
                        '1時間目終了時に補充(+6)が発生し、4時間目の品切れは 0 個（回避）になる',
                        '1時間目終了時は補充が発生せず、4時間目に 2 個の品切れがそのまま発生する',
                        '1時間目終了時に補充(+6)が発生するが、4時間目にも 2 個の品切れが発生する',
                        '1時間目終了時は補充が発生せず、4時間目終了時に在庫が 0 個でちょうど売り切れる'
                    ],
                    ans: 0,
                    explain: 'L=5 にすると1時間目の販売後在庫 4 が 4<=5 を満たすため即 +6 補充（次開始10）。2時間目10−4=6(補充なし)、3時間目6−2=4(<=5で+6補充→次開始10)、4時間目10−6=4となり品切れを完全回避できる！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_12',
                    label: 'シ',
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
                    id: 'q2_13',
                    label: 'ス',
                    points: 2,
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
                    id: 'q2_14',
                    label: 'セ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：大数の法則とモデルの限界',
                    prompt: 'シミュレーションの試行回数を10回から1,000回へ増やしたときの性質と現実への適用に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '大数の法則により、試行回数を増やすほど乱数による偶然のばらつきは小さくなり、平均値の推定は安定するが、天候急変などモデル外の要因は反映されない。',
                        b: '100回試行の平均品切れ回数が 0.22 回であった条件②を採用すれば、当日の本番営業では品切れが1回も発生しないことが数学的に保証される。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（試行回数増で乱数誤差は収束するがモデルに含まない外的要因は予測できない）。b は誤（平均 0.22 回は「約5回に1回程度は品切れが起き得る」意味であり、ゼロ保証ではない）。',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                }
            ]
        },

        // ====================================================================
        // 第3問（25点・DNCLプログラミング・11空欄・動的トレースモーダル付き！）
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
                    <span class="exam-tag">第3問A（配点 25点 / 目安17分）：脱力ロボ自販機レーン制御 ＆ 正面ミニ液晶フィルタ</span>
                    <p>次の文章を読み、後の問い（【ア】〜【サ】）に答えよ。プログラミング部の<strong>ペンギンさん</strong>と<strong>たこ焼きさん</strong>は、文化祭の展示企画として「脱力ロボ自動販売機」を製作している。この自動販売機は、内部の商品レーンを1次元配列で管理して先に入った商品から順に払い出す（先入れ先出し：FIFO）機能と、正面に取り付けた <code>5×5</code> のモノクロ液晶パネルへノイズを抑えた絵柄を表示する2次元配列画像処理機能を備えている。なお、以下のプログラムにおいて配列の添字はすべて <code>0</code> から始まり、<code>÷</code> は小数点以下を切り捨てた整数商を求める演算子とする。</p>
                </div>

                <div class="sub-block">
                    <h4>問1・問2　配列を引数にとる関数（先頭取り出し・前詰めシフト・1本補充とバグ検証）</h4>
                    <p>まず2人は、自販機の1つの商品レーンの在庫状態を、要素数 <code>5</code> の1次元配列 <code>Lane</code>（添字 <code>0〜4</code>）で表現することにした。配列の先頭 <code>Lane[0]</code> が取り出し口に最も近い「最前列（次に排出される商品）」を表し、後方へ向かって <code>Lane[1], Lane[2], ...</code> と商品が並ぶ。各要素には3桁の整数で表される商品番号を格納し、商品が置かれていない空きスロットには <code>0</code> を格納する。初期状態は <code>Lane = [101, 102, 103, 0, 0]</code>（商品番号101〜103が3本、後ろ2枠が空き）とする。</p>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ペンギンさん：</span><span>購入ボタンが押されたときの処理を関数 <code>toridashi(L)</code> として独立させておけば、レーンが複数に増えても使い回せるね。手順としては、まず最前列の商品番号 <code>L[0]</code> を変数 <code>s</code> に退避しておき、残りの商品をすべて1つずつ前（先頭側）へ詰めて、最後に一番後ろの枠 <code>L[n - 1]</code> へ空きを表す <code>0</code> を入れればいいはずだ（<strong>図3-1</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>ちょっと待って、前へ1つ詰めるループで <code>L[i] = L[i + 1]</code> を実行するとき、変数 <code>i</code> はどこまで回せばいいのかな？配列の要素数 <code>n</code> は 5 だから、<code>0</code> から <code>n - 1</code>（つまり 4）まで回すとどうなる？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>鋭い確認だね。もし <code>i = 4</code> のときに <code>L[4] = L[5]</code> を実行しようとすると、添字 <code>5</code> は配列の範囲外なのでエラーになってしまう。要素数 <code>n = 5</code> なら <code>L[0]←L[1]</code>, <code>L[1]←L[2]</code>, <code>L[2]←L[3]</code>, <code>L[3]←L[4]</code> の4回シフトすれば十分だから、上限は <span class="exam-uline"><span class="uline-tag">空欄【イ】</span></span> で止めなければならないよ。実際に初期配列 <code>[101, 102, 103, 0, 0]</code> へ <code>toridashi(Lane)</code> を1回実行すると、戻り値 <code>s = 101</code> が返され、配列 <code>Lane</code> の中身は <code>[102, 103, 0, 0, 0]</code> へ更新されるね。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ペンギンさん：</span><span>次は補充用の関数 <code>hoju(L, code)</code> です。仕様として、配列 <code>L</code> を先頭 <code>i = 0</code> から順に調べ、<strong>最初に見つかった空き枠（値が <code>0</code> の要素）1箇所だけ</strong>に新しい商品番号 <code>code</code> を入れて変数 <code>ireta</code> を <code>1</code> とし、空き枠が1つも見つからなければ <code>0</code> を返すようにしたいです（<strong>プログラム1</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>あ、さっき試運転で <code>Lane = [102, 103, 0, 0, 0]</code> の状態に対して、新商品 <code>205</code> を1本だけ補充しようと <code>hoju(Lane, 205)</code> を呼んだとき、誤って18行目の <span class="exam-uline"><span class="uline-tag">空欄【オ】</span></span> を書き忘れて実行してしまいました！そうしたら、1本しか入れていないはずなのに配列の中身が予想外の状態に変わってしまったんです…。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>なるほど！18行目の処理を書き忘れると、最初の空き枠 <code>L[2]</code> に <code>205</code> を入れた後も繰り返しが止まらず、次の <code>i = 3</code> や <code>i = 4</code> でも <code>L[i] == 0</code> の条件判定が続いてしまうね。そのとき配列 <code>Lane</code> がどう変化するか、28〜45行目の1日運用ログ処理とあわせて実際にトレースして確かめておこう。</span></div>
                    </div>

                    <div class="svg-frame">
                        <div class="fig-cap">図3-1：自販機レーン配列 <code>Lane</code> の前詰めシフト動作（<code>toridashi(Lane)</code> 1回実行時）</div>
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
                        <div class="dncl-head">プログラム1：レーン操作関数群（<code>toridashi</code>・<code>hoju</code>・<code>count_stock</code>）＆ 1日運用ログシミュレータ（DNCL・全45行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 toridashi(L) を定義する：
<span class="ln">02</span>   n = 要素数(L)
<span class="ln">03</span>   もし L[0] == 0 ならば：                # 先頭が空きなら売り切れ
<span class="ln">04</span>     0 を返す
<span class="ln">05</span>   s = L[0]
<span class="ln">06</span>   i を 0 から <span class="blank-chip">【 イ 】</span> まで 1 ずつ増やしながら繰り返す：
<span class="ln">07</span>     L[i] = <span class="blank-chip">【 ウ 】</span>
<span class="ln">08</span>   L[n - 1] = 0
<span class="ln">09</span>   s を返す
<span class="ln">10</span>
<span class="ln">11</span> 関数 hoju(L, code) を定義する：
<span class="ln">12</span>   n = 要素数(L)
<span class="ln">13</span>   ireta = 0
<span class="ln">14</span>   i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">15</span>     もし <span class="blank-chip">【 エ 】</span> ならば：
<span class="ln">16</span>       L[i] = code
<span class="ln">17</span>       ireta = 1
<span class="ln">18</span>       <span class="blank-chip">【 オ 】</span>
<span class="ln">19</span>   ireta を返す
<span class="ln">20</span>
<span class="ln">21</span> 関数 count_stock(L) を定義する：
<span class="ln">22</span>   cnt = 0
<span class="ln">23</span>   i を 0 から 要素数(L) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">24</span>     もし L[i] != 0 ならば：
<span class="ln">25</span>       cnt = cnt + 1
<span class="ln">26</span>   cnt を返す
<span class="ln">27</span>
<span class="ln">28</span> Lane = [101, 102, 103, 0, 0]             # 初期レーン（3本入り・2枠空き）
<span class="ln">29</span> Action  = ["BUY", "BUY", "ADD", "BUY", "ADD", "BUY"]
<span class="ln">30</span> AddCode = [0, 0, 205, 0, 208, 0]         # ADD時に補充する商品番号
<span class="ln">31</span> sold = 0                                 # 販売成功本数
<span class="ln">32</span> miss = 0                                 # 売り切れ回数
<span class="ln">33</span> refilled = 0                             # 補充成功回数
<span class="ln">34</span> t を 0 から 要素数(Action) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">35</span>   もし Action[t] == "BUY" ならば：
<span class="ln">36</span>     item = toridashi(Lane)
<span class="ln">37</span>     もし item != 0 ならば：
<span class="ln">38</span>       sold = sold + 1
<span class="ln">39</span>     そうでなければ：
<span class="ln">40</span>       miss = miss + 1
<span class="ln">41</span>   そうでなければ：
<span class="ln">42</span>     ok = hoju(Lane, AddCode[t])
<span class="ln">43</span>     refilled = refilled + ok
<span class="ln">44</span> zan = count_stock(Lane)
<span class="ln">45</span> 表示する("販売:", sold, "本 / 売切:", miss, "回 / 補充:", refilled, "回 / 残:", zan, "本")</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】【エ】【オ】【カ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　2次元配列 5×5 ミニ液晶パネルの 3×3 ぼかしフィルタ設計</h4>
                    <p>レーン制御が完成した2人は、続いて自販機正面に搭載するモノクロ液晶パネル（縦 <code>tate = 5</code> 画素、横 <code>yoko = 5</code> 画素）の明るさデータ <code>G[i][j]</code>（行 <code>i = 0〜4</code>、列 <code>j = 0〜4</code>、明るさは 0〜99 の整数）に対し、輪郭のギザギザを和らげる<strong>3×3 ぼかしフィルタ（平滑化処理）</strong>を実装することにした。</p>
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">🖼️ 【3×3 ぼかしフィルタの仕様】</div>
                        <ul>
                            <li>画像の外周（端の行 <code>i = 0</code>, <code>tate - 1</code> および端の列 <code>j = 0</code>, <code>yoko - 1</code>）は周囲8方向の隣画素がそろわないため<strong>処理対象から除外し、元の明るさをそのまま残す</strong>。</li>
                            <li>内側の各画素（<code>i = 1〜3, j = 1〜3</code>）のそれぞれについて、自分自身と上下左右・斜め4方向からなる<strong>3×3領域の明るさの合計 <code>wa</code></strong> を求め、<code>wa ÷ 9</code>（整数商：切り捨て）を新しい明るさとする。</li>
                        </ul>
                    </div>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ペンギンさん：</span><span>端の画素を除外するには、行の繰り返し変数 <code>i</code> も列の繰り返し変数 <code>j</code> も、0 や末尾まで回さずに内側の範囲だけに絞ればいいんだね。列が <code>1 から yoko - 2</code> なら、行の <code>i</code> も対称に <span class="exam-uline"><span class="uline-tag">空欄【ク】</span></span> まで回せば、配列外参照を起こさずに内側9画素だけ走査できるよ。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>内側の各画素 <code>(i, j)</code> に対して、縦のずれ <code>dy</code> を <code>-1〜1</code>、横のずれ <code>dx</code> を <code>-1〜1</code> の二重ループで回せば3×3の9画素を全部足せるね！ところで先生、<strong>プログラム2</strong>の 02 行目でわざわざ元配列 <code>G</code> と同じ内容の別配列 <code>Copy</code> を用意して、計算結果を <code>Copy[i][j]</code> へ書き込んでいるのはなぜですか？直接 <code>G[i][j] = wa ÷ 9</code> と書いた方がメモリ節約になる気がするのですが…。</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>試しに<strong>図3-2</strong>の配列で直接上書きした場合を想像してごらん。最初に処理する <code>(1, 1)</code> の周囲9画素は <code>0,0,0 / 0,18,9 / 0,9,36</code> で合計72だから、<code>G[1][1]</code> が元の <code>18</code> から <code>8</code> へ書き換わってしまうよね。すると次の <code>(1, 2)</code> や中心の <code>(2, 2)</code> を計算するとき、まだ使うはずだった元の <code>18</code> ではなく、すでにぼかした後の <code>8</code> を参照してしまい、正しい平均値からズレてしまうんだ！だからこそ、参照は常に元配列 <code>G</code>、書き込み先は複製配列 <code>Copy</code> へ分離して戻り値 <code>NewG</code> として返し、メイン処理（20〜36行目）で処理前後の輝度分布を比較するのが画像処理の鉄則なんだよ。</span></div>
                    </div>

                    <div class="svg-frame">
                        <div class="fig-cap">図3-2：5×5 液晶データ <code>G</code>（灰色＝外周の端画素、青枠＝内側の処理対象領域、金枠＝中心 (2,2)）</div>
                        <svg viewBox="0 0 460 212" class="exam-svg" aria-label="5x5 2次元配列データ図">
                            <rect x="2" y="2" width="456" height="208" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <text x="95" y="24" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="800">j=0</text>
                            <text x="155" y="24" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">j=1</text>
                            <text x="215" y="24" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">j=2</text>
                            <text x="275" y="24" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">j=3</text>
                            <text x="335" y="24" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="800">j=4</text>
                            <text x="48" y="54" text-anchor="end" fill="#94A3B8" font-size="11" font-weight="800">i=0</text>
                            <text x="48" y="88" text-anchor="end" fill="#38BDF8" font-size="11" font-weight="900">i=1</text>
                            <text x="48" y="122" text-anchor="end" fill="#38BDF8" font-size="11" font-weight="900">i=2</text>
                            <text x="48" y="156" text-anchor="end" fill="#38BDF8" font-size="11" font-weight="900">i=3</text>
                            <text x="48" y="190" text-anchor="end" fill="#94A3B8" font-size="11" font-weight="800">i=4</text>
                            <g fill="#1E293B" stroke="#475569">
                                <rect x="68" y="34" width="54" height="30"/><rect x="128" y="34" width="54" height="30"/><rect x="188" y="34" width="54" height="30"/><rect x="248" y="34" width="54" height="30"/><rect x="308" y="34" width="54" height="30"/>
                            </g>
                            <g fill="#94A3B8" font-size="12" font-weight="800" text-anchor="middle">
                                <text x="95" y="54">0</text><text x="155" y="54">0</text><text x="215" y="54">0</text><text x="275" y="54">0</text><text x="335" y="54">0</text>
                            </g>
                            <rect x="68" y="68" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <rect x="128" y="68" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="188" y="68" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="248" y="68" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="308" y="68" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <g font-size="13" font-weight="900" text-anchor="middle">
                                <text x="95" y="88" fill="#94A3B8">0</text><text x="155" y="88" fill="#FEF08A">18</text><text x="215" y="88" fill="#E0F2FE">9</text><text x="275" y="88" fill="#E0F2FE">0</text><text x="335" y="88" fill="#94A3B8">0</text>
                            </g>
                            <rect x="68" y="102" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <rect x="128" y="102" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="188" y="102" width="54" height="30" fill="#92400E" stroke="#FACC15" stroke-width="2.5"/>
                            <rect x="248" y="102" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="308" y="102" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <g font-size="13" font-weight="900" text-anchor="middle">
                                <text x="95" y="122" fill="#94A3B8">0</text><text x="155" y="122" fill="#E0F2FE">9</text><text x="215" y="122" fill="#FEF08A">36</text><text x="275" y="122" fill="#E0F2FE">9</text><text x="335" y="122" fill="#94A3B8">0</text>
                            </g>
                            <rect x="68" y="136" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <rect x="128" y="136" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="188" y="136" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="248" y="136" width="54" height="30" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
                            <rect x="308" y="136" width="54" height="30" fill="#1E293B" stroke="#475569"/>
                            <g font-size="13" font-weight="900" text-anchor="middle">
                                <text x="95" y="156" fill="#94A3B8">0</text><text x="155" y="156" fill="#E0F2FE">0</text><text x="215" y="156" fill="#E0F2FE">9</text><text x="275" y="156" fill="#FEF08A">18</text><text x="335" y="156" fill="#94A3B8">0</text>
                            </g>
                            <g fill="#1E293B" stroke="#475569">
                                <rect x="68" y="170" width="54" height="30"/><rect x="128" y="170" width="54" height="30"/><rect x="188" y="170" width="54" height="30"/><rect x="248" y="170" width="54" height="30"/><rect x="308" y="170" width="54" height="30"/>
                            </g>
                            <g fill="#94A3B8" font-size="12" font-weight="800" text-anchor="middle">
                                <text x="95" y="190">0</text><text x="155" y="190">0</text><text x="215" y="190">0</text><text x="275" y="190">0</text><text x="335" y="190">0</text>
                            </g>
                            <text x="412" y="76" text-anchor="middle" fill="#38BDF8" font-size="11" font-weight="900">内側 3×3</text>
                            <text x="412" y="92" text-anchor="middle" fill="#94A3B8" font-size="10">1..tate-2</text>
                            <text x="412" y="122" text-anchor="middle" fill="#FACC15" font-size="11" font-weight="900">中心(2,2)</text>
                            <text x="412" y="138" text-anchor="middle" fill="#FEF08A" font-size="10">周囲9画素</text>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム2：2次元配列 3×3 ぼかしフィルタ関数 <code>blur3x3</code> ＆ 輝度分布診断メイン（DNCL・全36行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 blur3x3(G, tate, yoko) を定義する：
<span class="ln">02</span>   Copy = G をそのまま複製した2次元配列
<span class="ln">03</span>   i を <span class="blank-chip">【 ク 】</span> まで 1 ずつ増やしながら繰り返す：
<span class="ln">04</span>     j を 1 から yoko - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">05</span>       wa = 0
<span class="ln">06</span>       dy を -1 から 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">07</span>         dx を -1 から 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">08</span>           wa = wa + <span class="blank-chip">【 ケ 】</span>
<span class="ln">09</span>       Copy[i][j] = wa ÷ 9   # 整数商（切り捨て）
<span class="ln">10</span>   Copy を返す
<span class="ln">11</span>
<span class="ln">12</span> 関数 count_bright(Img, tate, yoko, shikii) を定義する：
<span class="ln">13</span>   cnt = 0
<span class="ln">14</span>   i を 0 から tate - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">15</span>     j を 0 から yoko - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">16</span>       もし Img[i][j] &gt;= shikii ならば：
<span class="ln">17</span>         cnt = cnt + 1
<span class="ln">18</span>   cnt を返す
<span class="ln">19</span>
<span class="ln">20</span> tate = 5
<span class="ln">21</span> yoko = 5
<span class="ln">22</span> shikii = 10                              # 明るい画素とみなすしきい値
<span class="ln">23</span> cnt_before = count_bright(G, tate, yoko, shikii)
<span class="ln">24</span> NewG = blur3x3(G, tate, yoko)
<span class="ln">25</span> cnt_after = count_bright(NewG, tate, yoko, shikii)
<span class="ln">26</span> max_v = -1
<span class="ln">27</span> min_v = 999
<span class="ln">28</span> i を 1 から tate - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">29</span>   j を 1 から yoko - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">30</span>     もし NewG[i][j] &gt; max_v ならば：
<span class="ln">31</span>       max_v = NewG[i][j]
<span class="ln">32</span>     もし NewG[i][j] &lt; min_v ならば：
<span class="ln">33</span>       min_v = NewG[i][j]
<span class="ln">34</span> 表示する("中心(2,2):", G[2][2], "→", NewG[2][2])
<span class="ln">35</span> 表示する("しきい値10以上:", cnt_before, "個 →", cnt_after, "個")
<span class="ln">36</span> 表示する("内側最大:", max_v, "/ 内側最小:", min_v)</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【キ】【ク】【ケ】【コ】【サ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q3_0',
                    label: 'ア',
                    points: 2,
                    unit: '第4章：FIFO配列シフトの手計算トレース',
                    prompt: '初期状態 Lane = [101, 102, 103, 0, 0] に対して、正常な関数 toridashi(Lane) を 2 回連続で実行した直後の配列 Lane と、2回目に返される s の組合せを選べ。',
                    opts: [
                        'Lane = [103, 0, 0, 0, 0] ／ 返される s = 102',
                        'Lane = [102, 103, 0, 0, 0] ／ 返される s = 101',
                        'Lane = [103, 103, 0, 0, 0] ／ 返される s = 102',
                        'Lane = [0, 0, 0, 0, 0] ／ 返される s = 103'
                    ],
                    ans: 0,
                    explain: '1回目で s=101 が取り出され [102, 103, 0, 0, 0] に、2回目で s=102 が取り出され [103, 0, 0, 0, 0] になる！末尾の 0 埋めを忘れると 103 が重複する点も要確認。',
                    reviewApp: { title: 'ねこ宅配・配列パニック（配列演習）', url: `${GH_BASE}/joho1-ch4-array-panic/` }
                },
                {
                    id: 'q3_1',
                    label: 'イ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第4章：配列前詰めシフト境界条件',
                    prompt: 'プログラム1の 06 行目【イ】に入る繰り返しの上限式として正しいものを次の語群から選べ。',
                    opts: [
                        'n - 2',
                        'n - 1',
                        'n',
                        'n - 3',
                        'n + 1',
                        '0'
                    ],
                    ans: 0,
                    explain: 'L[i] = L[i + 1] を実行するため、i = n - 1 まで回すと L[n] にアクセスして配列範囲外エラーとなる。要素数 n=5 のとき i = 0, 1, 2, 3（つまり n - 2 = 3 まで）で 4 回シフトし、最後に L[4] = 0 を代入するのが正解！',
                    reviewApp: { title: '関数マトリョーシカの遺言（関数とスコープ）', url: `${GH_BASE}/joho1-ch4-matryoshka/` }
                },
                {
                    id: 'q3_2',
                    label: 'ウ',
                    points: 2,
                    unit: '第4章：1次元配列の添字操作',
                    prompt: 'プログラム1の 07 行目【ウ】に入る右辺の式として正しいものを選べ。',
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
                    label: 'エ',
                    points: 2,
                    unit: '第4章：配列の線形探索条件',
                    prompt: 'プログラム1の 15 行目【エ】に入る「空き枠を判定する条件式」として正しいものを選べ。',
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
                    label: 'オ',
                    points: 2,
                    unit: '第4章：繰り返し制御（break）',
                    prompt: 'プログラム1の 18 行目【オ】に入る処理として正しいものを選べ。',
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
                    label: 'カ',
                    points: 3,
                    unit: '第4章：break抜けバグの挙動トレース',
                    prompt: 'もし 18 行目【オ】を書き忘れたまま、Lane = [102, 103, 0, 0, 0] に対して hoju(Lane, 205) を1回実行した場合、実行直後の Lane の内容として正しいものを選べ。',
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
                    id: 'q3_5b',
                    label: 'キ',
                    points: 2,
                    unit: '第4章：2次元配列の端画素数と近傍画素数',
                    prompt: '図3-2の 5×5 液晶において、処理対象から除外される外周（端）の画素数と、内側1画素あたりに加算される近傍画素数の組合せを選べ。',
                    opts: [
                        '除外される端画素は 16 個 ／ 1画素あたり 9 個を加算',
                        '除外される端画素は 20 個 ／ 1画素あたり 8 個を加算',
                        '除外される端画素は 16 個 ／ 1画素あたり 5 個を加算',
                        '除外される端画素は 9 個 ／ 1画素あたり 9 個を加算'
                    ],
                    ans: 0,
                    explain: '全25画素から内側 3×3=9画素を引いた 25−9 = 16画素が外周の除外対象（四隅を重複して20個と数えるミスに注意！）。1画素あたり自分＋周囲8画素の計9個を加算する。',
                    reviewApp: { title: '二重ループ回転寿司（2次元配列と二重ループ）', url: `${GH_BASE}/joho1-ch4-sushi-2d/` }
                },
                {
                    id: 'q3_6',
                    label: 'ク',
                    points: 2,
                    unit: '第4章：2次元配列の境界除外ループ',
                    prompt: 'プログラム2の 03 行目【ク】に入る「端の行を除外する繰り返し範囲」として正しいものを選べ。',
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
                    label: 'ケ',
                    points: 3,
                    format: 'vocab6',
                    unit: '第4章：2次元配列の近傍参照（4重ループ）',
                    prompt: 'プログラム2の 08 行目【ケ】に入る加算対象の要素として正しいものを次の語群から選べ。',
                    opts: [
                        'G[i + dy][j + dx]',
                        'Copy[i + dy][j + dx]',
                        'G[dy][dx]',
                        'G[i + dx][j + dy]',
                        'G[i - 1][j - 1]',
                        'Copy[i][j]'
                    ],
                    ans: 0,
                    explain: '常にぼかし前の元画像 G から、現在位置 (i, j) に対して縦オフセット dy(-1..1)・横オフセット dx(-1..1) だけずらした G[i + dy][j + dx] を加算する。Copy を参照すると直前に書き換えた画素値が混ざってしまう！',
                    reviewApp: { title: '二重ループ回転寿司（2次元配列と二重ループ）', url: `${GH_BASE}/joho1-ch4-sushi-2d/` }
                },
                {
                    id: 'q3_7b',
                    label: 'コ',
                    points: 2,
                    unit: '第4章：複製配列 vs 直接上書きの数値ズレ検算',
                    prompt: '図3-2にプログラム2を正しく実行したときの Copy[1][2] の値と、もし Copy を使わず G を直接上書きしたとき（先に G[1][1] が 18 から 8 へ変化済み）の G[1][2] の値の組合せを選べ。',
                    opts: [
                        '正常版 Copy[1][2] = 9 ／ 直接上書き版 G[1][2] = 7',
                        '正常版 Copy[1][2] = 9 ／ 直接上書き版 G[1][2] = 9',
                        '正常版 Copy[1][2] = 8 ／ 直接上書き版 G[1][2] = 7',
                        '正常版 Copy[1][2] = 12 ／ 直接上書き版 G[1][2] = 10'
                    ],
                    ans: 0,
                    explain: '正常版は (0+0+0)+(18+9+0)+(9+36+9) = 81 → 81÷9 = 9。直接上書き版は左隣 G[1][1] がすでに 8 へ変化しているため 71÷9 = 7（切り捨て）と値がズレてしまう！',
                    reviewApp: { title: '二重ループ回転寿司（2次元配列と二重ループ）', url: `${GH_BASE}/joho1-ch4-sushi-2d/` }
                },
                {
                    id: 'q3_8',
                    label: 'サ',
                    points: 3,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第4章：複製配列の必要性 ＆ 3×3平均検算',
                    prompt: '図3-2のデータにプログラム2を実行した結果と設計理由に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '中心画素 NewG[2][2] の値は 12 となり、35行目で出力される「しきい値 10 以上の画素数」は処理前の 3 個から処理後の 1 個へ減少する。',
                        b: '02行目で複製配列 Copy を用意して書き込み先を分離しているのは、元配列 G を直接更新すると先行画素の変更値が後続画素の計算へ混入するのを防ぐためである。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 0,
                    explain: 'a・b ともに正！(2,2)の周囲3×3は合計108 → 108÷9 = 12。処理前の10以上は (1,1)=18, (2,2)=36, (3,3)=18 の3個だが、処理後は (2,2)=12 の1個だけになる。また Copy 分離は後続画素への更新値混入防止が目的！',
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
                        ['Step 0', '開始', '-', '-', '[101, 102, 103, 0, 0]', 'n = 5。L[0]!=0 を確認して取り出しへ'],
                        ['Step 1', '05行目', '-', '101', '[101, 102, 103, 0, 0]', 's = L[0] で101を退避'],
                        ['Step 2', '07行目', '0', '101', '[102, 102, 103, 0, 0]', 'L[0] = L[1]（102を前へ）'],
                        ['Step 3', '07行目', '1', '101', '[102, 103, 103, 0, 0]', 'L[1] = L[2]（103を前へ）'],
                        ['Step 4', '07行目', '2', '101', '[102, 103, 0, 0, 0]', 'L[2] = L[3]（0を前へ）'],
                        ['Step 5', '07行目', '3 (n-2)', '101', '[102, 103, 0, 0, 0]', 'L[3] = L[4]。ここでループ終了！'],
                        ['Step 6', '08-09行目', '-', '101', '[102, 103, 0, 0, 0]', 'L[4]=0 を確定し、s=101 を返す']
                    ]
                },
                {
                    id: 'tr_bug',
                    title: '② hoju(Lane, 205) break抜けバグ比較',
                    desc: 'Lane = [102, 103, 0, 0, 0] に対し、18行目の「繰り返しを抜ける」を書き忘れた場合の暴走トレース！',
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
                    desc: '図3-2の5×5データで、(1,1)→(1,2)→(1,3)→(2,1)→(2,2) を走査したとき、Copy分離と直接上書きで値がズレる瞬間！',
                    cols: ['処理画素(i,j)', '正常版 wa（G参照）', '正常版 Copy[i][j]', '直接上書き版 wa', '直接上書き版 G[i][j]', '差分の理由'],
                    rows: [
                        ['(1, 1)', '0+0+0+0+18+9+0+9+36 = 72', '72 ÷ 9 = 8', '72', '8', '最初なのでまだ一致'],
                        ['(1, 2)', '0+0+0+18+9+0+9+36+9 = 81', '81 ÷ 9 = 9', '71（18→8に変化済）', '71 ÷ 9 = 7（ズレ!）', '左隣(1,1)の上書き影響が混入'],
                        ['(1, 3)', '0+0+0+9+0+0+36+9+0 = 54', '54 ÷ 9 = 6', '52（9→7に変化済）', '52 ÷ 9 = 5（ズレ!）', '左隣(1,2)の7が混入し6→5へ'],
                        ['(2, 1)', '0+18+9+0+9+36+0+0+9 = 81', '81 ÷ 9 = 9', '69（18→8, 9→7）', '69 ÷ 9 = 7（ズレ!）', '上の2画素の更新値が混入'],
                        ['(2, 2)', '18+9+0+9+36+9+0+9+18 = 108', '108 ÷ 9 = 12', '99（8,7,5,7が混入）', '99 ÷ 9 = 11（ズレ!）', '先行4画素の更新値が連鎖混入！']
                    ]
                }
            ]
        },

        // ====================================================================
        // 第3問B（25点・別ルート特訓：バブルソート早期終了改良 × 二分探索・11空欄）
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
                    <span class="exam-tag">第3問B（配点 25点 / 目安17分）：景品コード整列（バブルソート改良）＆ 高速二分探索</span>
                    <p>次の文章を読み、後の問い（【ア】〜【サ】）に答えよ。文化祭スタンプラリーの景品引換所を担当する<strong>おにぎりさん</strong>と<strong>柴犬さん</strong>は、来場者が提示する景品IDから該当する景品データを素早く検索するプログラムを作成している。昨年は未整列の配列を先頭から1件ずつ調べる「線形探索」を使っていたが、今年は景品数が大幅に増える見込みのため、あらかじめ配列を<strong>バブルソート（早期終了改良版）</strong>で昇順に整列しておき、引換時には<strong>二分探索</strong>で検索する方式へ刷新することにした。配列の添字は <code>0</code> から始まり、<code>÷</code> は小数点以下を切り捨てた整数商を表す。</p>
                </div>

                <div class="sub-block">
                    <h4>問1・問2　バブルソートの交換有無フラグ改良（無駄な比較の削減）</h4>
                    <p>2人はまず、要素数 <code>n = 5</code> の配列 <code>Code = [12, 25, 18, 34, 49]</code>（1箇所だけ順序が逆転した「ほぼ整列済み」のデータ）を昇順に並べ替えるアルゴリズムを検証した。隣り合う要素 <code>Code[j]</code> と <code>Code[j + 1]</code> を比べて左が大きければ入れ替える標準のバブルソートでは、1パスごとに最大値が右端から1個ずつ確定するため、比較回数は <code>i = 0</code> で4回、<code>i = 1</code> で3回、<code>i = 2</code> で2回、<code>i = 3</code> で1回の計 <code>4 + 3 + 2 + 1 = 10回</code> となる。</p>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>配列 <code>[12, 25, 18, 34, 49]</code> を手で追ってみたら、最初のパス1（<code>i = 0</code>）で <code>25</code> と <code>18</code> を交換した時点で、もう <code>[12, 18, 25, 34, 49]</code> と完全に昇順になっているのに、標準のバブルソートだと残りのパス2・3・4も最後まで全部比較し続けてしまうんですね。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>そこで思いついたんだ！景品ID配列 <code>Code</code> と景品名配列 <code>Name</code> を同時に並べ替える関数 <code>bubble_opt(Code, Name)</code> を作り、各パスの開始時（06行目）に交換有無を記録するフラグ変数 <code>changed = 0</code> を用意しておき、隣接交換が起きたら <code>changed</code> を <span class="exam-uline"><span class="uline-tag">空欄【イ】</span></span> に書き換える。そして1パスが終わった直後（18行目）に「そのパスで1回も交換が起きなかった」ことが確認できたら、すでに全体が整列済みだと確定するから、外側ループを即座に打ち切れば無駄な比較を省けるよ！（<strong>プログラム1・図3B-1</strong>）</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>素晴らしい着眼だね！注意点として、07行目の内側ループ <code>j</code> の上限は、右端にすでに確定している <code>i</code> 個を除外し、かつ <code>Code[j + 1]</code> が配列範囲外に出ないように設定しよう。また、<strong>図3B-1</strong>と22〜36行目のベンチマーク処理をよく見てごらん。パス1では <code>25</code> と <code>18</code> の交換が起きたため <code>changed</code> が更新されてパス2へ進み、パス2で交換ゼロを確認して初めて早期終了するから、パス1だけで止まるわけではない点に気をつけて比較回数を数えてみよう。</span></div>
                    </div>

                    <div class="svg-frame">
                        <div class="fig-cap">図3B-1：<code>Code = [12, 25, 18, 34, 49]</code> に対する改良版バブルソートのパス推移</div>
                        <svg viewBox="0 0 540 132" class="exam-svg" aria-label="改良版バブルソートパス推移図">
                            <rect x="2" y="2" width="536" height="128" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <text x="14" y="26" fill="#94A3B8" font-size="11" font-weight="800">初期 (n=5):</text>
                            <g transform="translate(116, 10)">
                                <rect x="0" y="0" width="58" height="24" rx="4" fill="#1E293B" stroke="#64748B"/><text x="29" y="16" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">12</text>
                                <rect x="64" y="0" width="58" height="24" rx="4" fill="#F43F5E"/><text x="93" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">25</text>
                                <rect x="128" y="0" width="58" height="24" rx="4" fill="#F43F5E"/><text x="157" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">18</text>
                                <rect x="192" y="0" width="58" height="24" rx="4" fill="#1E293B" stroke="#64748B"/><text x="221" y="16" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">34</text>
                                <rect x="256" y="0" width="58" height="24" rx="4" fill="#1E293B" stroke="#64748B"/><text x="285" y="16" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="800">49</text>
                            </g>
                            <text x="434" y="26" fill="#FDA4AF" font-size="10" font-weight="800">25&gt;18 だけ逆転</text>
                            <text x="14" y="64" fill="#38BDF8" font-size="11" font-weight="900">パス1 (i=0):</text>
                            <g transform="translate(116, 48)">
                                <rect x="0" y="0" width="58" height="24" rx="4" fill="#0C4A6E" stroke="#38BDF8"/><text x="29" y="16" text-anchor="middle" fill="#E0F2FE" font-size="12" font-weight="800">12</text>
                                <rect x="64" y="0" width="58" height="24" rx="4" fill="#16A34A"/><text x="93" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">18</text>
                                <rect x="128" y="0" width="58" height="24" rx="4" fill="#16A34A"/><text x="157" y="16" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">25</text>
                                <rect x="192" y="0" width="58" height="24" rx="4" fill="#0C4A6E" stroke="#38BDF8"/><text x="221" y="16" text-anchor="middle" fill="#E0F2FE" font-size="12" font-weight="800">34</text>
                                <rect x="256" y="0" width="58" height="24" rx="4" fill="#14532D" stroke="#22C55E"/><text x="285" y="16" text-anchor="middle" fill="#86EFAC" font-size="12" font-weight="900">49確</text>
                            </g>
                            <text x="434" y="64" fill="#FEF08A" font-size="10" font-weight="800">4回比較(交換あり)</text>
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
                        <div class="dncl-head">プログラム1：早期終了フラグ付きバブルソート関数 <code>bubble_opt</code> ＆ 削減効果計測メイン（DNCL・全36行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 bubble_opt(Code, Name) を定義する：
<span class="ln">02</span>   n = 要素数(Code)
<span class="ln">03</span>   hikaku = 0
<span class="ln">04</span>   kokan = 0
<span class="ln">05</span>   i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">06</span>     changed = 0
<span class="ln">07</span>     j を 0 から <span class="blank-chip">【 ア 】</span> まで 1 ずつ増やしながら繰り返す：
<span class="ln">08</span>       hikaku = hikaku + 1
<span class="ln">09</span>       もし Code[j] &gt; Code[j + 1] ならば：
<span class="ln">10</span>         tmp_c = Code[j]
<span class="ln">11</span>         Code[j] = Code[j + 1]
<span class="ln">12</span>         Code[j + 1] = tmp_c
<span class="ln">13</span>         tmp_n = Name[j]
<span class="ln">14</span>         Name[j] = Name[j + 1]
<span class="ln">15</span>         Name[j + 1] = tmp_n
<span class="ln">16</span>         kokan = kokan + 1
<span class="ln">17</span>         changed = <span class="blank-chip">【 イ 】</span>
<span class="ln">18</span>     もし <span class="blank-chip">【 ウ 】</span> ならば：
<span class="ln">19</span>       繰り返しを抜ける
<span class="ln">20</span>   [hikaku, kokan] を返す
<span class="ln">21</span>
<span class="ln">22</span> Code = [12, 25, 18, 34, 49]
<span class="ln">23</span> Name = ["ペン", "マグ", "缶バッジ", "タオル", "パーカー"]
<span class="ln">24</span> n = 要素数(Code)
<span class="ln">25</span> std_cmp = n * (n - 1) ÷ 2               # 改良前の固定比較回数
<span class="ln">26</span> res = bubble_opt(Code, Name)
<span class="ln">27</span> saved = std_cmp - res[0]
<span class="ln">28</span> 表示する("比較回数:", res[0], "回 / 交換回数:", res[1], "回")
<span class="ln">29</span> 表示する("改良前から削減:", saved, "回")
<span class="ln">30</span> 表示する("整列後先頭3件:", Code[0], Name[0], Code[1], Name[1], Code[2], Name[2])
<span class="ln">31</span>
<span class="ln">32</span> Asc  = [12, 18, 25, 34, 49]
<span class="ln">33</span> Desc = [49, 34, 25, 18, 12]
<span class="ln">34</span> r_asc  = bubble_opt(Asc,  ["a", "b", "c", "d", "e"])
<span class="ln">35</span> r_desc = bubble_opt(Desc, ["a", "b", "c", "d", "e"])
<span class="ln">36</span> 表示する("完全昇順:", r_asc[0], "回 / 完全降順:", r_desc[0], "回")</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】【エ】【オ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　昇順配列への二分探索 ＆ 境界更新バグ検証・計算量比較</h4>
                    <p>続いて2人は、昇順に整列された8要素配列 <code>A = [12, 18, 25, 34, 49, 60, 72, 88]</code>（添字 <code>0〜7</code>）から、指定された景品ID <code>key</code> の格納位置を探し、見つかればその添字を、存在しなければ <code>-1</code> を <code>mitsukatta</code> へ残す<strong>二分探索</strong>（<strong>プログラム2・図3B-2</strong>）を実装した。</p>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>探索範囲の左端 <code>hidari = 0</code>、右端 <code>migi = 7</code> から始めて、毎回中央の添字 <code>mannaka = (hidari + migi) ÷ 2</code>（小数切り捨て）を <code>key</code> と比べるんだ。一致すれば発見！もし <code>A[mannaka] &lt; key</code> なら、配列は昇順だから <code>mannaka</code> より左には答えがない。すでに不一致と分かった <code>mannaka</code> 自身も捨てて、新しい左端 <code>hidari</code> を <span class="exam-uline"><span class="uline-tag">空欄【キ】</span></span> へ進めるよ。逆に <code>A[mannaka] &gt; key</code> なら右端 <code>migi</code> を <span class="exam-uline"><span class="uline-tag">空欄【ク】</span></span> へ縮めるんだね。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>なるほど！<strong>図3B-2</strong>で <code>key = 72</code> を探すと、1回目は <code>(0 + 7) ÷ 2 = 3</code> で <code>A[3] = 34 &lt; 72</code> だから右半分へ絞られていくね。先頭から順に調べる線形探索だと <code>A[0]</code> から <code>A[6]</code> まで7回比較が必要だけど、二分探索ならずっと少なくて済むはずだ！</span></div>
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>あ、先生！さっきテスト中に誤って13行目を <code>hidari = mannaka</code>（<code>+ 1</code> を書き忘れた状態）にしてしまい、27行目のリクエスト配列に含まれる未登録キー <code>key = 99</code> を処理したら、画面がフリーズして処理がまったく終わらなくなりました！なぜこんなことが起きたのですか？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>とても重要なバグの体験だね！<code>hidari</code> と <code>migi</code> が隣り合った <code>hidari = 6, migi = 7</code> の場面を考えてごらん。<code>(6 + 7) ÷ 2</code> の整数商（切り捨て）はいくつになる？そう、<code>6</code> だよね！<code>A[6] = 72 &lt; 99</code> だから13行目が実行されるけれど、<code>+ 1</code> がないと <code>hidari</code> に再び <code>6</code> が代入されて範囲が1ミリも縮まらなくなるんだ。さらに将来、景品数が <code>1,000</code> 件に増えたときの最大比較回数も <code>2¹⁰ = 1,024</code> を手がかりに見積もっておこう。</span></div>
                    </div>

                    <div class="svg-frame">
                        <div class="fig-cap">図3B-2：昇順配列 <code>A</code>（添字 0〜7）に対する <code>key = 72</code> の二分探索絞り込み</div>
                        <svg viewBox="0 0 540 124" class="exam-svg" aria-label="二分探索の絞り込み図">
                            <rect x="2" y="2" width="536" height="120" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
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
                            <line x1="26" y1="68" x2="516" y2="68" stroke="#38BDF8" stroke-width="2.5"/>
                            <text x="270" y="81" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="800">1回目: 0..7 (mid=3: 34&lt;72 → hidari=4)</text>
                            <line x1="274" y1="90" x2="516" y2="90" stroke="#FACC15" stroke-width="2.5"/>
                            <text x="395" y="103" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="800">2回目: 4..7 (mid=5: 60&lt;72 → hidari=6) → 3回目 mid=6 発見!</text>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム2：二分探索関数 <code>bsearch</code> ＆ 来場者リクエスト一括照合ベンチマーク（DNCL・全41行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 bsearch(A, key) を定義する：
<span class="ln">02</span>   hidari = 0
<span class="ln">03</span>   migi = 要素数(A) - 1
<span class="ln">04</span>   mitsukatta = -1
<span class="ln">05</span>   steps = 0
<span class="ln">06</span>   hidari &lt;= migi の間繰り返す：
<span class="ln">07</span>     steps = steps + 1
<span class="ln">08</span>     mannaka = (hidari + migi) ÷ 2   # 整数商（切り捨て）
<span class="ln">09</span>     もし A[mannaka] == key ならば：
<span class="ln">10</span>       mitsukatta = mannaka
<span class="ln">11</span>       繰り返しを抜ける
<span class="ln">12</span>     そうでなくもし A[mannaka] &lt; key ならば：
<span class="ln">13</span>       hidari = <span class="blank-chip">【 キ 】</span>
<span class="ln">14</span>     そうでなければ：
<span class="ln">15</span>       migi = <span class="blank-chip">【 ク 】</span>
<span class="ln">16</span>   [mitsukatta, steps] を返す
<span class="ln">17</span>
<span class="ln">18</span> 関数 lsearch_steps(A, key) を定義する：
<span class="ln">19</span>   steps = 0
<span class="ln">20</span>   i を 0 から 要素数(A) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">21</span>     steps = steps + 1
<span class="ln">22</span>     もし A[i] == key ならば：
<span class="ln">23</span>       steps を返す
<span class="ln">24</span>   steps を返す
<span class="ln">25</span>
<span class="ln">26</span> A = [12, 18, 25, 34, 49, 60, 72, 88]    # 昇順整列済みの景品ID配列
<span class="ln">27</span> Query = [72, 50, 18, 99]                # 来場者の検索リクエスト4件
<span class="ln">28</span> hit = 0
<span class="ln">29</span> not_found = 0
<span class="ln">30</span> sum_bin = 0
<span class="ln">31</span> sum_lin = 0
<span class="ln">32</span> q を 0 から 要素数(Query) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">33</span>   r = bsearch(A, Query[q])
<span class="ln">34</span>   sum_bin = sum_bin + r[1]
<span class="ln">35</span>   sum_lin = sum_lin + lsearch_steps(A, Query[q])
<span class="ln">36</span>   もし r[0] != -1 ならば：
<span class="ln">37</span>     hit = hit + 1
<span class="ln">38</span>   そうでなければ：
<span class="ln">39</span>     not_found = not_found + 1
<span class="ln">40</span> 表示する("発見:", hit, "件 / 未登録:", not_found, "件")
<span class="ln">41</span> 表示する("合計比較回数 二分:", sum_bin, "回 vs 線形:", sum_lin, "回")</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【カ】【キ】【ク】【ケ】【コ】【サ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q3b_1',
                    label: 'ア',
                    points: 2,
                    format: 'vocab6',
                    unit: '第4章：バブルソート内側ループ上限',
                    prompt: 'プログラム1の 07 行目【ア】に入る、確定済みの右端 i 個を除外する内側ループ j の上限式を次の語群から選べ。',
                    opts: [
                        'n - 2 - i',
                        'n - 1 - i',
                        'n - i',
                        'n - 2 + i',
                        'n - 2',
                        'i + 1'
                    ],
                    ans: 0,
                    explain: '隣接要素 Code[j] と Code[j + 1] を比較するため、初期（i=0）でも j の最大値は n - 2。さらにパスごとに右端が i 個ずつ確定するため上限は n - 2 - i となる！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_2',
                    label: 'イ',
                    points: 2,
                    unit: '第4章：交換有無フラグの記録',
                    prompt: 'プログラム1の 17 行目【イ】に入る「このパスで交換が発生したことを示す値」を選べ。',
                    opts: [
                        '1',
                        '0',
                        '-1',
                        'n'
                    ],
                    ans: 0,
                    explain: 'パスの冒頭（06行目）で changed = 0 に初期化しているため、交換が実行されたら changed = 1 を立てて「まだ整列途中だった」と記録する。',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_3',
                    label: 'ウ',
                    points: 2,
                    unit: '第4章：早期終了条件（計算量削減）',
                    prompt: 'プログラム1の 18 行目【ウ】に入る「整列完了と判定して外側ループを打ち切る条件式」を選べ。',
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
                    label: 'エ',
                    points: 2,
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
                    id: 'q3b_4b',
                    label: 'オ',
                    points: 2,
                    unit: '第4章：最良ケース vs 最悪ケース比較回数',
                    prompt: '要素数 5 の配列が最初から完全昇順 [12, 18, 25, 34, 49] の場合と、完全降順 [49, 34, 25, 18, 12] の場合における、プログラム1（改良版）の比較回数の組合せを選べ。',
                    opts: [
                        '完全昇順は 4 回 ／ 完全降順は 10 回',
                        '完全昇順は 0 回 ／ 完全降順は 10 回',
                        '完全昇順は 4 回 ／ 完全降順は 16 回',
                        '完全昇順は 5 回 ／ 完全降順は 20 回'
                    ],
                    ans: 0,
                    explain: '完全昇順ならパス1の4回比較で交換ゼロ（changed==0）となり即終了！完全降順では全パスで交換が発生するため 4+3+2+1 = 10回比較となる。',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_4c',
                    label: 'カ',
                    points: 3,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第4章：二分探索の前提条件とループ継続条件（<= vs <）',
                    prompt: 'プログラム2（二分探索）の前提条件と 06 行目の継続条件に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '二分探索は探索のたびに範囲を半分へ絞るため、昇順や降順に整列されていないランダムな配列に対してもそのまま適用して必ず目的の値を探せる。',
                        b: '06行目の条件を hidari < migi ではなく等号付きの hidari <= migi にするのは、探索範囲が最後の1要素（hidari == migi）になったときの調べ落としを防ぐためである。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 2,
                    explain: 'a は誤（二分探索はデータが昇順または降順に整列済みであることが絶対前提！）。b は正（hidari == migi の最後の1要素がちょうど key と一致するケースを見落とさないため等号 <= が必須）。',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_5',
                    label: 'キ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第4章：二分探索の左端更新',
                    prompt: 'プログラム2の 13 行目【キ】に入る、A[mannaka] < key のとき右半分へ探索範囲を絞る更新式を次の語群から選べ。',
                    opts: [
                        'mannaka + 1',
                        'mannaka - 1',
                        'mannaka',
                        'migi - 1',
                        'hidari + 1',
                        'migi'
                    ],
                    ans: 0,
                    explain: '中央値より key が大きいので答えは右半分にある。すでに不一致と確認済みの mannaka 自身も除外するため、新しい左端は mannaka + 1 にする！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_6',
                    label: 'ク',
                    points: 2,
                    unit: '第4章：二分探索の右端更新',
                    prompt: 'プログラム2の 15 行目【ク】に入る、A[mannaka] > key のとき左半分へ探索範囲を絞る更新式を選べ。',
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
                    id: 'q3b_6b',
                    label: 'ケ',
                    points: 2,
                    unit: '第4章：二分探索（未登録キーの終了トレース）',
                    prompt: '配列 A = [12, 18, 25, 34, 49, 60, 72, 88] から存在しない key = 50 を正常なプログラム2で探索したとき、終了時の mitsukatta の値と比較回数の組合せを選べ。',
                    opts: [
                        'mitsukatta = -1 ／ 比較回数は 3 回',
                        'mitsukatta = 4 ／ 比較回数は 3 回',
                        'mitsukatta = -1 ／ 比較回数は 8 回',
                        'mitsukatta = 0 ／ 比較回数は 4 回'
                    ],
                    ans: 0,
                    explain: '1回目 0..7(mid=3: 34<50 → hidari=4)、2回目 4..7(mid=5: 60>50 → migi=4)、3回目 4..4(mid=4: 49<50 → hidari=5)。hidari(5) <= migi(4) が偽となり終了！比較3回で mitsukatta = -1 のままとなる。',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3b_7',
                    label: 'コ',
                    points: 3,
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
                    label: 'サ',
                    points: 3,
                    unit: '第4章：+1忘れ無限ループバグ ＆ 計算量 O(log2 N)',
                    prompt: '13 行目を誤って hidari = mannaka（+1 忘れ）としたまま配列に存在しない key = 99 を探索したときの挙動と、昇順1,000要素での二分探索の最大比較回数（目安）の組合せを選べ。',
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
        // 第4問（25点・データの活用・11空欄）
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
                    <span class="exam-tag">第4問（配点 25点 / 目安15分）：売店の日別販売トレンドと学習・定期テスト得点データ分析</span>
                    <p>次の文章を読み、後の問い（【ア】〜【サ】）に答えよ。探究活動のデータ分析班に所属する<strong>柴犬さん</strong>と<strong>ブロッコリーさん</strong>は、校内売店における新商品「冷やしちくわうどん」の7日間の販売数推移と、本校の2・3年生200名を対象に実施した平日学習時間・生活習慣・定期テスト得点データを分析し、課題の発見と検証を進めている。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　時系列データの移動平均（平滑化と幅の比較）</h4>
                    <p>まず2人は、売店から提供された冷やしちくわうどんの日別販売数（1日目〜7日目）を折れ線グラフに描いてみた。ところが、天気や部活動の大会日程の影響で「18個 → 30個 → 12個 → 24個 → 36個 → 18個 → 30個」と1日ごとに激しく上下しており、売上が伸びているのか落ちているのか一目で判断できなかった。そこで2人は、各日とその前後 <code>±k</code> 日分の平均値をとる<strong>移動平均</strong>を用いることにした（<strong>表4-1・図4-0</strong>）。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ブロッコリーさん：</span><span>前後 <code>±1日</code>（つまり自分と前日・翌日の計3日分）の平均をとる「3日移動平均」を試しに計算してみよう。2日目の3日移動平均は、1〜3日目の平均だから <code>(18 + 30 + 12) ÷ 3 = 20.0個</code>、3日目は2〜4日目の平均だから <code>(30 + 12 + 24) ÷ 3 = 22.0個</code> になるよ！なお、1日目は前日がなく7日目は翌日がないから、両端の2日間は計算対象外（<code>—</code>）になるね。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>すごい！生データはあんなにギザギザしていたのに、3日移動平均を<strong>図4-0</strong>の青い実線で結んでみると <code>20.0 → 22.0 → [ ? ] → 26.0 → 28.0</code> と綺麗な上昇トレンドが浮かび上がっているじゃないか！それなら、もっと幅を広げて前後 <code>±2日</code>（計5日分）の「5日移動平均」（ピンク色の実線）にしたらどうなるんだろう？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>表4-1の下の行と図4-0のピンク色の線をよく見比べてみよう。5日移動平均は前後2日ずつ必要だから、計算できるのは3日目〜5日目の3日間だけになり、値はすべて <code>24.0個</code> の水平な線になっているね。幅を広げたときに起きる「滑らかさ」「両端の計算できない日数」「急激な変化への反応」の3点に注目して整理しておこう。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ブロッコリーさん：</span><span>なるほど！もし文化祭準備期間の連続 <code>30日間</code> の売上データに対して、1週間単位の「前後 <code>±3日</code>（計7日間）」の移動平均をとる場合も、最初と最後で何日ずつ計算できなくなるかをあらかじめ見積もっておけば、レポートの分析期間を決めやすいね（<strong>【ウ】</strong>）。</span></div>
                    </div>

                    <div class="exam-cond-box">
                        <div class="exam-cond-title">📌 【移動平均の定義と分析メモ】</div>
                        <ul>
                            <li><strong>前後 ±k 日移動平均（窓幅 <code>2k + 1</code> 日）</strong>：ある日 <code>t</code> を中心に <code>t - k</code> 日目から <code>t + k</code> 日目までの計 <code>2k + 1</code> 日間の算術平均を <code>t</code> 日目の値とする。</li>
                            <li><strong>両端の欠落</strong>：全 <code>N</code> 日間のデータに対して、先頭 <code>k</code> 日間と末尾 <code>k</code> 日間の計 <code>2k</code> 日間は前後がそろわないため算出不可（有効日数は <code>N - 2k</code> 日間）。</li>
                            <li><strong>平滑化と応答性のトレードオフ</strong>：<code>k</code> を大きくすると短期的な上下動（ノイズ）は強く平滑化される一方、急な需要増減への立ち上がり反応は鈍くなる。</li>
                        </ul>
                    </div>

                    <div class="fig-cap">表4-1：冷やしちくわうどんの日別販売数と移動平均（小数第1位まで表記）</div>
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
                            <line x1="56" y1="24" x2="56" y2="148" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="56" y1="148" x2="516" y2="148" stroke="#64748B" stroke-width="1.5"/>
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
                            <polyline points="76,94 146,58 216,112 286,76 356,40 426,94 496,58" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,3"/>
                            <g fill="#CBD5E1">
                                <circle cx="76" cy="94" r="3.5"/><circle cx="146" cy="58" r="3.5"/><circle cx="216" cy="112" r="3.5"/><circle cx="286" cy="76" r="3.5"/><circle cx="356" cy="40" r="3.5"/><circle cx="426" cy="94" r="3.5"/><circle cx="496" cy="58" r="3.5"/>
                            </g>
                            <polyline points="146,88 216,82 286,76 356,70 426,64" fill="none" stroke="#38BDF8" stroke-width="3.2"/>
                            <g fill="#38BDF8">
                                <circle cx="146" cy="88" r="4.5"/><circle cx="216" cy="82" r="4.5"/><circle cx="286" cy="76" r="5" fill="#FACC15"/><circle cx="356" cy="70" r="4.5"/><circle cx="426" cy="64" r="4.5"/>
                            </g>
                            <polyline points="216,76 286,76 356,76" fill="none" stroke="#F472B6" stroke-width="3.2"/>
                            <g fill="#F472B6">
                                <circle cx="216" cy="76" r="4"/><circle cx="356" cy="76" r="4"/>
                            </g>
                            <line x1="72" y1="18" x2="94" y2="18" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4,2"/>
                            <text x="99" y="21" fill="#CBD5E1" font-size="10" font-weight="800">日別生データ</text>
                            <line x1="184" y1="18" x2="206" y2="18" stroke="#38BDF8" stroke-width="3"/>
                            <text x="211" y="21" fill="#38BDF8" font-size="10" font-weight="900">3日移動平均(±1日)</text>
                            <line x1="336" y1="18" x2="358" y2="18" stroke="#F472B6" stroke-width="3"/>
                            <text x="363" y="21" fill="#F472B6" font-size="10" font-weight="900">5日移動平均(±2日)</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　箱ひげ図の比較と単回帰直線・残差プロット（±3σ 外れ値分析）</h4>
                    <p>次に2人は、本校の定期テスト得点について4クラス（A〜D組、各クラス人数は同一の40名）の分布を比較するため、五数要約をまとめた<strong>表4-2</strong>および<strong>箱ひげ図（図4-1）</strong>を作成した。なお、図4-1では各クラスの箱の中央に引かれた黄色い縦線が中央値（第2四分位数）を表し、外れ値は含まれていないものとする。箱の横幅（第3四分位数 <code>Q3</code> − 第1四分位数 <code>Q1</code>）である<strong>四分位範囲（IQR）</strong>は、中央50%のデータの散らばりの大きさを示す重要な指標である。</p>
                    <div class="fig-cap">表4-2：4クラス（各40名）の定期テスト得点における五数要約と四分位範囲（点）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>クラス</th><th>最小値</th><th>第1四分位数 (Q1)</th><th>中央値 (Q2)</th><th>第3四分位数 (Q3)</th><th>最大値</th><th>範囲 (最大−最小)</th><th>四分位範囲 (IQR)</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>A組</td><td>40</td><td>55</td><td>68</td><td>78</td><td>92</td><td>52</td><td>23</td></tr>
                            <tr><td>B組</td><td>35</td><td>52</td><td>74</td><td>82</td><td>96</td><td>61</td><td>30</td></tr>
                            <tr><td>C組</td><td>48</td><td>64</td><td>70</td><td>76</td><td>88</td><td>40</td><td>12</td></tr>
                            <tr><td>D組</td><td>30</td><td>45</td><td>62</td><td>80</td><td>98</td><td>68</td><td>35</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>表4-2と図4-1を並べて見ると、B組は中央値が <code>74点</code> で一番高いけれど、箱の幅（IQR）は <code>30点</code> と広くて上位と下位の差が大きいんだね。一方、C組は中央値 <code>70点</code> で2番目だけれど、IQRがわずか <code>12点</code> でクラス全体がまとまっているよ！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>いい読み取りだね。ここで気をつけたいのが「箱ひげ図（五数要約）から確実に言えること」と「言えないこと」の線引きだよ。たとえば中央値や四分位数の定義から人数の割合（半数以上・25%以上など）は断定できるけれど、<strong>平均値</strong>や特定の狭い点帯（例：80点台の人数）を勝手に決めつけてはいけないんだ（<strong>【エ】【オ】</strong>）。</span></div>
                    </div>
                    <div class="svg-frame">
                        <div class="fig-cap">図4-1：4クラス（A〜D組）の定期テスト得点の箱ひげ図（黄線＝中央値）</div>
                        <svg viewBox="0 0 540 185" class="exam-svg" aria-label="4クラスの箱ひげ図">
                            <rect x="2" y="2" width="536" height="181" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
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
                            <text x="56" y="39" text-anchor="end" fill="#E2E8F0" font-size="12" font-weight="900">A組</text>
                            <line x1="132" y1="35" x2="454" y2="35" stroke="#38BDF8" stroke-width="2"/>
                            <line x1="132" y1="27" x2="132" y2="43" stroke="#38BDF8" stroke-width="2"/>
                            <line x1="454" y1="27" x2="454" y2="43" stroke="#38BDF8" stroke-width="2"/>
                            <rect x="225" y="25" width="143" height="20" fill="#0284C7" fill-opacity="0.55" stroke="#38BDF8" stroke-width="2"/>
                            <line x1="306" y1="25" x2="306" y2="45" stroke="#FACC15" stroke-width="3"/>
                            <text x="306" y="21" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="800">68</text>
                            <text x="56" y="73" text-anchor="end" fill="#FACC15" font-size="12" font-weight="900">B組</text>
                            <line x1="101" y1="69" x2="479" y2="69" stroke="#F472B6" stroke-width="2"/>
                            <line x1="101" y1="61" x2="101" y2="77" stroke="#F472B6" stroke-width="2"/>
                            <line x1="479" y1="61" x2="479" y2="77" stroke="#F472B6" stroke-width="2"/>
                            <rect x="206" y="59" width="186" height="20" fill="#DB2777" fill-opacity="0.55" stroke="#F472B6" stroke-width="2"/>
                            <line x1="343" y1="59" x2="343" y2="79" stroke="#FACC15" stroke-width="3"/>
                            <text x="343" y="55" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="900">74</text>
                            <text x="56" y="107" text-anchor="end" fill="#A3E635" font-size="12" font-weight="900">C組</text>
                            <line x1="182" y1="103" x2="430" y2="103" stroke="#A3E635" stroke-width="2"/>
                            <line x1="182" y1="95" x2="182" y2="111" stroke="#A3E635" stroke-width="2"/>
                            <line x1="430" y1="95" x2="430" y2="111" stroke="#A3E635" stroke-width="2"/>
                            <rect x="281" y="93" width="74" height="20" fill="#65A30D" fill-opacity="0.6" stroke="#A3E635" stroke-width="2"/>
                            <line x1="318" y1="93" x2="318" y2="113" stroke="#FACC15" stroke-width="3"/>
                            <text x="318" y="89" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="800">70 (IQR=12)</text>
                            <text x="56" y="141" text-anchor="end" fill="#E2E8F0" font-size="12" font-weight="900">D組</text>
                            <line x1="70" y1="137" x2="492" y2="137" stroke="#FB923C" stroke-width="2"/>
                            <line x1="70" y1="129" x2="70" y2="145" stroke="#FB923C" stroke-width="2"/>
                            <line x1="492" y1="129" x2="492" y2="145" stroke="#FB923C" stroke-width="2"/>
                            <rect x="163" y="127" width="217" height="20" fill="#EA580C" fill-opacity="0.5" stroke="#FB923C" stroke-width="2"/>
                            <line x1="268" y1="127" x2="268" y2="147" stroke="#FACC15" stroke-width="3"/>
                            <text x="268" y="123" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="800">62</text>
                        </svg>
                    </div>

                    <p style="margin-top:10px;">さらに2人は、平日学習時間 <code>x</code>（時間）から定期テスト得点 <code>y</code>（点）を予測するため、回帰分析によって単回帰直線 <code>y = 10x + 45</code> を求めた。しかし、この直線が個々の生徒の得点をどの程度正確に当てられているかを詳しく調べるため、無作為抽出した15名について横軸に学習時間 <code>x</code>、縦軸に<strong>残差（<code>実測値 − 推定値</code>）</strong>をとった<strong>残差プロット（図4-2）</strong>を作成した。</p>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ブロッコリーさん：</span><span>残差は「実際のテスト得点（実測値）」から「回帰直線で計算した推定値」を引いた差だから、実測値が予測より高ければプラス、低ければマイナスになるんだね。例えば<strong>表4-3</strong>の生徒C（学習時間 <code>x = 3.0</code> 時間・実測 <code>93点</code>）は、回帰直線からの予測とどれだけズレているんだろう（<strong>【カ】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>もし回帰直線の予測精度がとても高ければ、どの生徒も予測どおりの点数をとるから、残差プロットの点群は <code>0</code> の水平ライン付近に狭く集まるよ。逆に、残差の標準偏差 <code>σ = 5.0点</code> の3倍である <code>±3σ</code>（<code>±15点</code>）の赤い破線を大きく飛び出している生徒は「勉強時間の割に極端に高得点、あるいは極端に低得点だった外れ値候補」として個別に要因を調べる価値があるんだ。図4-2と表4-3を見比べて、赤破線の内側ギリギリ（<code>+14</code> や <code>-14</code>）の点と完全に外側にある点を正確に見分けよう。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>あ、そういえばこの単回帰直線 <code>y = 10x + 45</code> は、観測データ（<code>0〜5時間</code>）から各点の残差の2乗和が最小になるように求めたんですよね。もしここに <code>x = 12時間</code> をそのまま代入すると <code>y = 165点</code> なんてあり得ない点数になってしまいますが、観測範囲を大きく超えて直線を延ばす予測には特別な注意が必要なんですよね（<strong>【ク】</strong>）？</span></div>
                    </div>

                    <div class="fig-cap">表4-3：抽出15名のうち残差の絶対値が大きい代表5名の実測値・推定値・残差（<code>y = 10x + 45</code>）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>生徒</th><th>平日学習時間 x</th><th>実測得点 y</th><th>回帰推定値 ŷ</th><th>残差 (y − ŷ)</th><th>±3σ (±15点) 判定</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>生徒A</td><td>1.5 時間</td><td>77 点</td><td>60 点</td><td>+17 点</td><td>外側（外れ値候補）</td></tr>
                            <tr><td>生徒B</td><td>2.5 時間</td><td>84 点</td><td>70 点</td><td>+14 点</td><td>内側（境界内）</td></tr>
                            <tr><td>生徒C</td><td>3.0 時間</td><td>93 点</td><td>75 点</td><td><strong>[ ? ]</strong></td><td>外側（外れ値候補）</td></tr>
                            <tr><td>生徒D</td><td>3.5 時間</td><td>66 点</td><td>80 点</td><td>-14 点</td><td>内側（境界内）</td></tr>
                            <tr><td>生徒E</td><td>4.0 時間</td><td>66 点</td><td>85 点</td><td>-19 点</td><td>外側（外れ値候補）</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame">
                        <div class="fig-cap">図4-2：単回帰直線 <code>y = 10x + 45</code> に対する残差プロット（抽出15名、±3σ = ±15点）</div>
                        <svg viewBox="0 0 540 218" class="exam-svg" aria-label="残差プロット図">
                            <rect x="2" y="2" width="536" height="214" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <line x1="68" y1="24" x2="68" y2="188" stroke="#64748B" stroke-width="1.5"/>
                            <line x1="68" y1="106" x2="514" y2="106" stroke="#38BDF8" stroke-width="2"/>
                            <line x1="68" y1="52" x2="514" y2="52" stroke="#F43F5E" stroke-width="1.8" stroke-dasharray="6,4"/>
                            <line x1="68" y1="160" x2="514" y2="160" stroke="#F43F5E" stroke-width="1.8" stroke-dasharray="6,4"/>
                            <text x="510" y="46" text-anchor="end" fill="#FDA4AF" font-size="10.5" font-weight="900">+3σ (+15点)</text>
                            <text x="510" y="174" text-anchor="end" fill="#FDA4AF" font-size="10.5" font-weight="900">-3σ (-15点)</text>
                            <g fill="#94A3B8" font-size="10" text-anchor="end">
                                <text x="61" y="38">+20</text>
                                <text x="61" y="56" fill="#FDA4AF">+15</text>
                                <text x="61" y="110" fill="#38BDF8">0</text>
                                <text x="61" y="164" fill="#FDA4AF">-15</text>
                                <text x="61" y="182">-20</text>
                            </g>
                            <g fill="#94A3B8" font-size="10" text-anchor="middle">
                                <text x="68" y="203">0h</text>
                                <text x="156" y="203">1h</text>
                                <text x="244" y="203">2h</text>
                                <text x="332" y="203">3h</text>
                                <text x="420" y="203">4h</text>
                                <text x="508" y="203">5h (学習時間 x)</text>
                            </g>
                            <g fill="#38BDF8">
                                <circle cx="112" cy="95" r="4.5"/>
                                <circle cx="156" cy="117" r="4.5"/>
                                <circle cx="182" cy="99" r="4.5"/>
                                <circle cx="226" cy="124" r="4.5"/>
                                <circle cx="244" cy="92" r="4.5"/>
                                <circle cx="288" cy="56" r="4.5"/>
                                <circle cx="305" cy="113" r="4.5"/>
                                <circle cx="350" cy="88" r="4.5"/>
                                <circle cx="376" cy="156" r="4.5"/>
                                <circle cx="402" cy="101" r="4.5"/>
                                <circle cx="446" cy="120" r="4.5"/>
                                <circle cx="480" cy="94" r="4.5"/>
                            </g>
                            <circle cx="200" cy="45" r="6" fill="#F43F5E" stroke="#FEF08A" stroke-width="2"/>
                            <text x="200" y="34" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">+17</text>

                            <circle cx="332" cy="41" r="6" fill="#F43F5E" stroke="#FEF08A" stroke-width="2"/>
                            <text x="332" y="30" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">+18 (x=3.0)</text>

                            <circle cx="420" cy="174" r="6" fill="#F43F5E" stroke="#FEF08A" stroke-width="2"/>
                            <text x="420" y="191" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">-19</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【エ】【オ】【カ】【キ】【ク】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　因果関係3条件の検証・帯グラフ（割合 vs 実数）・オープンデータ比較</h4>
                    <p>アンケート項目の相関行列を調べた結果、次の2つの強い正の相関が見つかった。発表スライドへ「因果関係がある」と結論づけてよいか、ゼミの議論で批判的に検証することになった。</p>
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">🔎 追加調査で見つかった2つの強い相関</div>
                        <ul>
                            <li><strong>相関①</strong>：「学習塾に通っている生徒ほど定期テストの得点が高い」（追加聞き取りの結果、実は『家庭の学習環境や元々の学習意欲の高さ』が「通塾すること」と「高得点をとること」の双方を同時に押し上げていることが判明した）</li>
                            <li><strong>相関②</strong>：「栄養ドリンクを飲む回数が多い生徒ほど深夜の学習時間が長い」（追加聞き取りの結果、栄養ドリンクを飲んだせいで勉強したくなったのではなく、実は『テスト前で深夜まで勉強するから眠気覚ましに飲んでいる』ことが判明した）</li>
                        </ul>
                    </div>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>なるほど、相関①と相関②はどちらも強い相関があるけれど、直接の因果関係と断定してはいけない理由の種類が違うんだね！次に、2年生（計120人）と3年生（計80人）で「1日2時間以上学習する生徒」をまとめた帯グラフ（<strong>図4-3</strong>）を見てみよう。3年生の方が赤い帯が長い（60%）から、2時間以上勉強している生徒の<strong>人数</strong>も3年生の方が多いって発表していいかな？</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ブロッコリーさん：</span><span>ちょっと待って柴犬さん！帯グラフは各学年を100%に揃えた「構成比（割合）」のグラフだよ。2年生と3年生は全体の人数（母数）が違うから、それぞれの割合に学年人数を掛け直して<strong>実数</strong>を比べないと大変な勘違いをしてしまうよ！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>いい指摘だね。最後に、今回の本校の調査結果を、自治体が公開している外部のオープンデータ（他校や全国調査）と突き合わせて比較するときに、分析者として必ず確認すべきデータの前提条件（調査年や定義の整合性、抽出の偏りなど）もあわせて押さえておこう。</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ブロッコリーさん：</span><span>たとえば自治体のオープンデータでは「学習時間」に塾の授業時間を含めているのに、本校のアンケートでは自宅学習のみを聞いていた場合、同じ「2時間以上」でも定義が違うから単純比較はできないんだね！調査年度や標本抽出の方法も含めて確認しないとダメだ（<strong>【サ】</strong>）。</span></div>
                    </div>

                    <div class="svg-frame" style="margin-top:8px;">
                        <div class="fig-cap">図4-3：学年別「1日2時間以上学習する生徒の割合」帯グラフ（対象計200名）</div>
                        <svg viewBox="0 0 540 132" class="exam-svg" aria-label="学年別帯グラフ">
                            <rect x="2" y="2" width="536" height="128" rx="10" fill="#0B132B" stroke="#334155" stroke-width="1.5"/>
                            <text x="16" y="42" fill="#38BDF8" font-size="12" font-weight="900">2年生</text>
                            <text x="16" y="57" fill="#94A3B8" font-size="10">(計 120人)</text>
                            <rect x="96" y="24" width="210" height="36" rx="4" fill="#0284C7"/>
                            <text x="201" y="47" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">2時間以上：50%</text>
                            <rect x="308" y="24" width="210" height="36" rx="4" fill="#334155"/>
                            <text x="413" y="47" text-anchor="middle" fill="#CBD5E1" font-size="12" font-weight="800">2時間未満：50%</text>
                            <text x="16" y="94" fill="#F472B6" font-size="12" font-weight="900">3年生</text>
                            <text x="16" y="109" fill="#94A3B8" font-size="10">(計 80人)</text>
                            <rect x="96" y="76" width="252" height="36" rx="4" fill="#DB2777"/>
                            <text x="222" y="99" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">2時間以上：60%</text>
                            <rect x="350" y="76" width="168" height="36" rx="4" fill="#334155"/>
                            <text x="434" y="99" text-anchor="middle" fill="#CBD5E1" font-size="12" font-weight="800">2時間未満：40%</text>
                        </svg>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ケ】【コ】【サ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q4_1',
                    label: 'ア',
                    points: 2,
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
                    label: 'イ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：移動平均の幅（±1日 vs ±2日）の比較',
                    prompt: '図4-0のように移動平均の幅を「前後±1日（3日分）」から「前後±2日（5日分）」へ広げたときの変化に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '短期的な上下動がより強くならされてグラフは滑らかになる一方、両端で計算できない日数が増え、急な変化への反応は鈍くなる。',
                        b: '移動平均の幅を広げるほど平均する日数が増えるため、元の生データの最大値より高い新たなピーク値がグラフ上に必ず出現する。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（±1日は両端2日、±2日は両端4日欠落し、曲線は滑らかになるが急変への追従は鈍る）。b は誤（平均値は常に元データの最小値〜最大値の範囲内に収まるため、元の最大値を超えるピークは絶対に生まれない！）。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_2b',
                    label: 'ウ',
                    points: 2,
                    unit: '第6章：移動平均の有効日数・両端欠落計算',
                    prompt: 'もし日別販売データが連続 30 日間あるとき、「前後 ±3日（計7日間）」の移動平均を算出できる有効日数と、両端で算出できない欠落日数の合計の組合せを選べ。',
                    opts: [
                        '算出できるのは 24 日間 ／ 両端の欠落は計 6 日間',
                        '算出できるのは 27 日間 ／ 両端の欠落は計 3 日間',
                        '算出できるのは 23 日間 ／ 両端の欠落は計 7 日間',
                        '算出できるのは 26 日間 ／ 両端の欠落は計 4 日間'
                    ],
                    ans: 0,
                    explain: '前後 ±3日 なので最初の3日間（1〜3日目）と最後の3日間（28〜30日目）の計 3×2 = 6日間は算出不可。有効日数は 30 − 6 = 24日間となる！',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_3',
                    label: 'エ',
                    points: 2,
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
                    id: 'q4_3b',
                    label: 'オ',
                    points: 2,
                    multi: 2,
                    unit: '第6章：箱ひげ図の真偽判定（言えること・言えないこと）',
                    prompt: '表4-2・図4-1の箱ひげ図（各クラス40名）から「確実に正しいと言える記述」を、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        'B組では、74点以上の生徒がクラス全体の半数（20名）以上いる。',
                        'C組の平均点は70点ちょうどであり、D組の平均点より必ず8点高い。',
                        '4クラスの中で中央50%の散らばり（四分位範囲）が最も小さいのは C組（12点）である。',
                        'A組とD組を比べると、80点以上の生徒数はA組の方が確実に多い。',
                        'B組とC組はいずれも得点が80点台の生徒が1人も存在しない。'
                    ],
                    ans: [0, 2],
                    explain: 'B組の中央値が74点なので「74点以上が半数以上」は確実、また表4-2・図4-1よりC組のIQR=12点が最小も確実！平均点は五数要約から確定できず、D組はQ3=80なので80点以上が25%以上（10名以上）いる点にも注意。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_4',
                    label: 'カ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第6章：単回帰直線と残差の計算',
                    prompt: '単回帰直線 y = 10x + 45 において、表4-3の生徒C（学習時間 x = 3.0 時間・実測 93 点）の残差（実測値 − 推定値）として正しいものを次の語群から選べ。',
                    opts: [
                        '+18 点',
                        '-18 点',
                        '+15 点',
                        '-15 点',
                        '+48 点',
                        '+75 点'
                    ],
                    ans: 0,
                    explain: '推定値 ŷ = 10 × 3.0 + 45 = 75 点。残差 = 実測値 − 推定値 = 93 − 75 = +18 点！引き算の向きを逆にして -18 点とする引っかけに要注意。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_5',
                    label: 'キ',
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
                    id: 'q4_5b',
                    label: 'ク',
                    points: 2,
                    unit: '第6章：最小二乗法 ＆ 外挿（観測範囲外予測）の危険',
                    prompt: '単回帰直線を求める標準手法の原理と、観測範囲（0〜5時間）を大きく超える x = 12時間 を代入して y = 165点 と強引に予測する危険な行為の名称の組合せを選べ。',
                    opts: [
                        '各点の残差の2乗和を最小にする最小二乗法 ／ 範囲外予測は外挿',
                        '各点の残差の単純和を最大にする最大二乗法 ／ 範囲外予測は内挿',
                        '各点から直線への垂線距離を足す線形補間法 ／ 範囲外予測は層別',
                        '各点の絶対値の中央値を揃える移動平均法 ／ 範囲外予測は標本化'
                    ],
                    ans: 0,
                    explain: '回帰直線は同じ x における縦方向の差（残差）の2乗和を最小にする「最小二乗法」で求める。観測データの範囲外へ直線を延ばして予測する「外挿」は100点超えのような非現実的予測を招く！',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_6',
                    label: 'ケ',
                    points: 3,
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
                    label: 'コ',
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
                    label: 'サ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第1章・第6章：オープンデータ比較・調査整合性',
                    prompt: '学校の調査結果と自治体の公開オープンデータを突き合わせて考察する際の扱いに関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '公的機関が公開しているオープンデータであれば、本校の調査と年度が5年ずれていたり「学習時間」の定義が異なっていたりしても、そのまま同一基準で合算比較できる。',
                        b: '2つのデータ間で相関係数が 0.8 以上になっていれば、標本抽出の偏りや第三の要因の有無を確認しなくても、必ず直接の因果関係があると証明できる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 3,
                    explain: 'a・b ともに誤！異なるデータソースを結合・比較するときは「調査年度・項目定義・抽出の偏り」の整合性確認が不可欠であり、相関係数が高くても擬似相関や逆因果の検証なしに因果関係は証明できない！',
                    reviewApp: { title: 'バズりペンギンの情報社会テレビ局', url: `${GH_BASE}/joho1-ch1-media-tv/` }
                }
            ]
        }
    ]
};
