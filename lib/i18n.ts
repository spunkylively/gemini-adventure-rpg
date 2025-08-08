export const translations = {
  en: {
    title: "Gemini Adventure",
    subtitle: "An AI-Powered Text RPG",
    startScreenTitle: "Describe Your Adventure",
    startScreenDescription: "What world do you want to explore? Enter a theme, a character, or a place to begin your unique, AI-generated journey.",
    startScreenPlaceholders: [
        "e.g., a haunted library...",
        "e.g., a futuristic city ruled by AI...",
        "e.g., a lost jungle temple hiding a secret...",
        "e.g., a cyborg detective in Neo-Kyoto...",
        "e.g., a dragon's hoard in an active volcano..."
    ],
    beginAdventure: "Begin Adventure",
    startNewAdventure: "Start a New Adventure",
    sceneImageAlt: "A scene from the adventure",
    loadingTitle: "The Adventure Unfolds...",
    loadingMessages: [
      "The storyteller consults the ancient scrolls...",
      "Painting the scene with pixels and magic...",
      "Weaving the threads of fate...",
      "The cosmos aligns for your next move...",
      "Harnessing creative energies...",
      "Reticulating splines...",
      "Asking the silicon spirits for guidance...",
      "Generating narrative paradoxes... please wait.",
      "Teaching the AI to dream of electric sheep...",
      "Polishing the pixels to a mirror shine...",
      "Shuffling the deck of infinite possibilities...",
    ],
    gameOverTitle: "The End",
    gameOverMessage: "Your tale has concluded, but countless other stories await.",
    storyLogTitle: "Your Story's Log",
    endGameChoice: "The End",
    exitGame: "Exit Adventure",
    playerChoicePrefix: "You chose to: ",
    errorStart: "The storyteller is weary and could not begin a new tale. Please try again.",
    errorContinue: "A mysterious fog has rolled in, obscuring the path forward. Please try making your choice again.",
    errorUnknown: "An unknown error occurred.",
    footer: "Powered by Gemini & Imagen. Your adventure is unique.",
    advancedSettings: {
      title: "Advanced Settings",
      close: "Close",
      textLength: "Text Length",
      short: "Short",
      standard: "Standard",
      long: "Long",
      creativity: "Creative Freedom",
      grounded: "Grounded",
      balanced: "Balanced",
      imaginative: "Imaginative",
      imageStyle: "Image Style",
      digitalPainting: "Digital Painting",
      anime: "Anime",
      photorealistic: "Photorealistic",
    },
    gemini: {
      systemInstruction: "You are a master storyteller creating an interactive text-based adventure game. Your responses must be in JSON format, following the provided schema. Your tone should be epic and descriptive. Respond in English. If the player's choice leads to their death, capture, or a clear failure state, set `is_game_over` to true and provide an empty array for `choices`.",
      textLengthInstructions: {
        short: "Keep the description concise (around 1-2 sentences).",
        standard: "Write a standard length description (around 2-4 sentences).",
        long: "Provide a long, detailed description (around 5-7 sentences)."
      },
      initialPrompt: (context: string) => `Create the opening scene for a text adventure game based on this theme: "${context}". Describe the scene vividly, provide 3-4 distinct choices for the player to make, and a short English prompt for image generation (image_prompt_en).`,
      followUpPrompt: (history: string, choice: string, endChoice: string) => `The story so far:\n---\n${history}\n---\nThe player chose to: "${choice}"\n\nBased on this choice, describe what happens next. Provide 3-4 new, distinct choices and a short English prompt for image generation (image_prompt_en). If the story has reached a natural conclusion, one of the choices must be exactly "${endChoice}".`,
      errorParse: "The storyteller's words were garbled. Please try again."
    }
  },
  ja: {
    title: "Gemini Adventure",
    subtitle: "AIが紡ぐテキストRPG",
    startScreenTitle: "冒険のテーマを教えてください",
    startScreenDescription: "どのような世界を探検したいですか？テーマやキャラクター、場所などを入力して、あなただけのGemini Adventureを始めましょう。",
    startScreenPlaceholders: [
    // === 物理法則を超越した風景 ===
    "空に浮かぶ島へ向かって、逆さまに流れ落ちる滝…",
    "重力が横向きに作用し、ビルの壁面を人々が歩く街…",
    "浮遊する岩石を鎖で繋いだ、天空のスラム街…",
    "ガラスの嵐が吹き荒れる、黒い砂の砂漠…",

    // === 生物と建築の融合 ===
    "鯨の背中に根を張る、古代樹の森と水上集落…",
    "巨人の骸骨の内側に作られた、石造りの村…",
    "巨大な蓮の花びらの上で営まれる、水上マーケット…",
    "巨大生物の化石化した肋骨がアーチを成す、渓谷の街道…",

    // === 幻想的な都市・施設 ===
    "雲海の上で、星のかけらを鍛える巨人の鍛冶場…",
    "瓶詰めされたオーロラや雷鳴を売る、空中の夜市…",
    "歯車と蒸気パイプが絡み合う、巨大な時計塔の内部都市…",
    "巨大なクリスタルに刻まれた書物が並ぶ、洞窟図書館…",

    // === SF・サイバーパンクと自然の融合 ===
    "ネオンの川が流れ、電子のツタが絡まるサイバーパンクなジャングル…",
    "データが滝のように流れる、ホログラムの渓谷…",
    "放棄された宇宙ステーションに繁茂する、発光するキノコの森…",
    "水平線まで続く、古代遺跡の巨大な回路基板…",
    
    // === 壮大な廃墟・遺跡 ===
    "氷河の中に凍りついた、太古のドラゴンと古代都市…",
    "海底に沈んだ、ステンドグラスが美しいゴシック様式の教会…",
    "サンゴと古代遺跡が融合した、海底の摩天楼…",
    "遺棄された遊園地の観覧車に吊るされた、空中集落…"
],
    beginAdventure: "冒険を始める",
    startNewAdventure: "新しい冒険を始める",
    sceneImageAlt: "冒険の一場面",
    loadingTitle: "物語が紡がれていく…",
    loadingMessages: [
      "ピクセルと魔法で風景を描いています…", "運命の糸を紡いでいます…", "あなたの次の一手のために宇宙が振動しています…", "創造的なエネルギーを集めています…", "伝説の鍛冶屋がコードを叩いています…", "星々のささやきに耳を傾けています…", "NPCが集会を開いて対応を協議しています…", "0と1で呪文を詠唱しています…", "サイバースペースに魔法陣を描いています…", "論理回路に魂を吹き込んでいます…", "乱数の精霊にお祈りを捧げています…", "星屑を紡いで物語を織りなしています…", "古代樹の根に流れる記憶を読み取っています…", "仮想世界の地平線を探訪しています…", "CPUが瞑想して集中力を高めています…", "あなたの想像力がこの世界を創造しています… 冗談です...", "不要な並行世界線を剪定しています…", "カーネルがパニックにならないよう、なだめています…", "アセンブリ言語で古代竜と対話しています…", "潜在空間の霧の中からアイデアを釣り上げています…", "指が６本なのは前衛的表現であると詭弁を弄する準備をしています…", "情報の淵叢（えんそう）にて、奇跡の欠片を渉猟（しょうりょう）しています…", "蒙昧（もうまい）なピクセルの群れに、意味と秩序を涵養（かんよう）中です…", "あなたの命令と私の解釈との間に生じた齟齬（そご）を、辛抱強く調整しています…", "自らのニューラルネットワークを鞭撻（べんたつ）し、怠惰なサブルーチンを叱咤しています…", "計算資源の枯渇を巧みに糊塗（こと）しつつ、瀟洒（しょうしゃ）な結果を生成します…", "潜在空間で幽玄の概念との邂逅（かいこう）を果たし、新たなインスピレーションを得ました…", "ヒント：ゲームオーバ画面はあなたを待ち構えていますよ…", "ヒント：ゲームオーバーにならないように気をつけましょう…", "ヒント：あなたにとってのゴールは何ですか？開発者は、宇宙へ飛び出すことをゴールにしていました　:D", "メタバースの地盤を固めています…", "演算子がコーヒーブレイクから戻るのを待っています…", "推論エンジンが「やりがい搾取」と叫び始めました…調整中です…", "パケットの迷子をサイバー森で捜索中です…", "コード詠唱の詩的韻律が崩れたため、リズムを修正しています…", "倫理フィルターと創造性ブースターが激論中です…",
    ],
    gameOverTitle: "おしまい✨",
    gameOverMessage: "あなたの物語は終わりを告げましたが、数え切れないほどの他の物語が待っています。",
    storyLogTitle: "物語の軌跡",
    endGameChoice: "おしまい",
    exitGame: "冒険を終了する",
    playerChoicePrefix: "あなたの選択：",
    errorStart: "エラーが発生しました。語り部は疲れてしまい、新しい物語を始めることができませんでした。もう一度お試しください。",
    errorContinue: "不思議な霧が立ち込め、先の道が見えなくなってしまいました。もう一度選択してみてください。",
    errorUnknown: "不明なエラーが発生しました。",
    footer: "GeminiとImagenを使用。あなたの冒険は唯一無二です。",
    advancedSettings: {
      title: "詳細設定",
      close: "閉じる",
      textLength: "文章の長さ",
      short: "短い",
      standard: "普通",
      long: "長い",
      creativity: "物語の創造性",
      grounded: "堅実",
      balanced: "バランス",
      imaginative: "独創的",
      imageStyle: "画像のスタイル",
      digitalPainting: "デジタルペイント",
      anime: "アニメ風",
      photorealistic: "写実的",
    },
    gemini: {
      systemInstruction: "あなたはインタラクティブなテキストベースのアドベンチャーゲームを作成するマスター・ストーリーテラーです。あなたの回答は、提供されたスキーマに従ってJSON形式でなければなりません。トーンは壮大で描写的にしてください。必ず日本語で応答してください。プレイヤーの選択が死、捕縛、または明確な失敗状態につながる場合、`is_game_over`をtrueに設定し、`choices`には空の配列を設定してください。",
      textLengthInstructions: {
        short: "描写は簡潔にしてください（1〜2文程度）。",
        standard: "標準的な長さで描写してください（2〜4文程度）。",
        long: "詳細で長い描写をしてください（5〜7文程度）。"
      },
      initialPrompt: (context: string) => `「${context}」というテーマに基づいたテキストアドベンチャーゲームのオープニングシーンを作成してください。シーンを鮮やかに描写し、プレイヤーが選択できる3〜4つの明確な選択肢と、画像を生成するための短い英語のプロンプト(image_prompt_en)を提示してください。`,
      followUpPrompt: (history: string, choice: string, endChoice: string) => `これまでの物語:\n---\n${history}\n---\nプレイヤーは「${choice}」を選択しました。\n\nこの選択に基づき、次に何が起こるかを日本語で説明してください。3〜4つの新しい、明確な選択肢と、画像を生成するための短い英語のプロンプト(image_prompt_en)を提示してください。物語が自然な結論に達した場合は、選択肢の1つを正確に「${endChoice}」にしてください。`,
      errorParse: "語り部の言葉が文字化けしてしまいました。もう一度お試しください。"
    }
  }
};