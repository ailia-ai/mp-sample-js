var mpwebgl, faceIndex = 1,
    hairIndex = 0,
    animeHairIndex = 0,
    beardIndex = 0,
    animeBeardIndex = 0,
    glassesIndex = 0,
    voiceIndex = 0,
    cosmeLipIndex = 0, cosmeCheekIndex = 0, cosmeEyeIndex =0,
    animIndex = 0,
    expressionIndex = 0,
    lensIndex = 0,
    accessoryIndex = 0,
    expressionApplied = false,
    loadingbar, inputbar, footer;
var beardId, hairId, glassesId;
// 現在表示しているアバターが実写に基づくものかどうか。
// コンタクトレンズ／コスメの利用可否、および眼鏡ボタンの挙動
// （実写=従来のGlasses / 非実写=Accessory）を切り替えるために保持する。
var currentFaceIsPhoto = false;
// 現在表示しているアバターで Hair ボタンを無効化すべきかどうか。
// 読み込んだ顔の bin ファイル名が hairDisabledFaceFiles に含まれる場合に true。
var currentFaceHairDisabled = false;
function initEvt(){
    $( "#avatarChange" ).bind( "click", onAvatarChange);
    $( "#hairChange" ).bind( "click", onHairChange);
    $( "#hairClear" ).bind( "click", onHairClear);
    $( "#glassesChange" ).bind( "click", onGlassesChange);
    $( "#glassesClear" ).bind( "click", onGlassesClear);
    $( "#beardChange" ).bind( "click", onBeardChange);
    $( "#beardClear" ).bind( "click", onBeardClear);
    $( "#cosmeLip" ).bind( "click", onCosmeLipChange);
    $( "#cosmeCheek" ).bind( "click", onCosmeCheekChange);
    $( "#cosmeEye" ).bind( "click", onCosmeEyeChange);
    $( "#cosmeClear" ).bind( "click", onCosmeClear);
    $( "#animationStart" ).bind( "click", onAnimationStart);
    $( "#voiceStart" ).bind( "click", onVoiceStart);
    $( "#expressionStart" ).bind( "click", onExpressionChange);
    $( "#lensChange" ).bind("click", onLensChange);
    $( "#lensClear" ).bind("click", onLensClear);
}
function onAvatarChange() {
    if(faceFiles == undefined || faceFiles == null || faceFiles.length <= 0)
        return;
    enableAnimButton();
    var faceName = faceFiles[faceIndex];
    var faceId = mpwebgl.instance.loadnextface("items/face/" + faceName);
    if(faceId == 0){
        currentFaceIsPhoto = isPhotoBasedFace(faceName);
        updatePhotoOnlyButtons();
        currentFaceHairDisabled = isHairDisabledFace(faceName);
        updateHairButtons();
        if (++faceIndex == faceFiles.length)
            faceIndex = 0;
    }
    else
        console.error("load face fail");
}

// 髪ボタン（Change）。実写系アバターでは items/hair の髪を、
// アニメ調アバターでは items/hair_anime の髪をそれぞれ切り替える。
// Hair 無効化対象の顔では何もしない。
function onHairChange() {
    if(currentFaceHairDisabled)
        return;
    var dir = currentFaceIsPhoto ? 'items/hair/' : 'items/hair_anime/';
    var dirs = currentFaceIsPhoto ? hairDirs : animeHairDirs;
    if(dirs == undefined || dirs == null || dirs.length <= 0)
        return;
    var index = currentFaceIsPhoto ? hairIndex : animeHairIndex;
    hairId = mpwebgl.instance.loadhair(dir + dirs[index]);
    if(hairId){
        if (++index == dirs.length)
            index = 0;
        if(currentFaceIsPhoto)
            hairIndex = index;
        else
            animeHairIndex = index;
    }
    else
        console.error("load hair fail");
}

// 髭ボタン（Change）。実写系アバターでは items/beard の髭を、
// アニメ調アバターでは items/beard_anime の髭をそれぞれ切り替える。
function onBeardChange() {
    var dir = currentFaceIsPhoto ? 'items/beard/' : 'items/beard_anime/';
    var dirs = currentFaceIsPhoto ? beardDirs : animeBeardDirs;
    if(dirs == undefined || dirs == null || dirs.length <= 0)
        return;
    var index = currentFaceIsPhoto ? beardIndex : animeBeardIndex;
    beardId = mpwebgl.instance.loadbeard(dir + dirs[index]);
    if(beardId > 0){
        if (++index == dirs.length)
            index = 0;
        if(currentFaceIsPhoto)
            beardIndex = index;
        else
            animeBeardIndex = index;
    }
    else
        console.error("load beard fail");
}

// 眼鏡ボタン（Change）。実写アバターでは従来の眼鏡(Glasses)を、
// 実写でないアバターではアクセサリー(Accessory)を切り替える。
function onGlassesChange() {
    if(currentFaceIsPhoto){
        if(glassesDirs == undefined || glassesDirs == null || glassesDirs.length <= 0)
            return;
        glassesId = mpwebgl.instance.loadglasses('items/glasses/' + glassesDirs[glassesIndex]);
        if(glassesId > 0){
            if (++glassesIndex == glassesDirs.length)
                glassesIndex = 0;
        }
        else
            console.error("load glasses fail");
    } else {
        if(accessoryDirs == undefined || accessoryDirs == null || accessoryDirs.length <= 0)
            return;
        var accessoryId = mpwebgl.instance.loadaccessory('items/accessory/' + accessoryDirs[accessoryIndex]);
        if(accessoryId > 0){
            if (++accessoryIndex == accessoryDirs.length)
                accessoryIndex = 0;
        }
        else
            console.error("load accessory fail");
    }
}

// Cancel whatever effect (Animation / Speech / Expression) is currently
// applied, so that Animation / Speech / Expression are mutually exclusive.
function stopCurrentEffects() {
    // Stop any playing animation or speech audio.
    mpwebgl.instance.pauseaudio();
    mpwebgl.instance.unloadanimation();
    mpwebgl.instance.destroyvoice();
    // Reset a previously applied static expression back to neutral.
    if(expressionApplied){
        mpwebgl.instance.loadexpression(0, 100, 0.0, 1.0);
        expressionApplied = false;
    }
}

function onExpressionChange() {
    // Cancel a running Animation / Speech before applying the expression.
    stopCurrentEffects();
    var maxIndex = 7;
    var expressId = mpwebgl.instance.loadexpression(expressionIndex, 100, 1.0, 1.0);
    if(expressId > 0){
        expressionApplied = true;
        if (++expressionIndex == maxIndex)
            expressionIndex = 0;
    }
    else {
         console.error("load expression fail");
    }
}

function onVoiceStart() {
    if(voiceFiles == undefined || voiceFiles == null || voiceFiles.length <= 0)
        return;
    var typevoice = 2;
    var isPlaying = mpwebgl.instance.isanimplaying(typevoice);
    if(isPlaying == typevoice){
        // Tapping Speech again while it is playing stops it (toggle).
        stopCurrentEffects();
        return;
    }
    // Switching from Animation / Expression: cancel it first.
    stopCurrentEffects();
    var voiceId = mpwebgl.instance.loadvoice('items/voice/' + voiceFiles[voiceIndex]);
    if(voiceId > 0){
        if (++voiceIndex == voiceFiles.length)
            voiceIndex = 0;
    }
    else
        console.log("load voice fail");
}

function onAnimationStart() {
    if($(this).attr("disabled")){
        return;
    }
    var typevoice = 1;
    var isPlaying = mpwebgl.instance.isanimplaying(typevoice);
    if(isPlaying == typevoice){
        // Tapping Animation again while it is playing stops it (toggle).
        stopCurrentEffects();
        return;
    }
    // Switching from Speech / Expression: cancel it first.
    stopCurrentEffects();
    if(animDirs == undefined || animDirs == null || animDirs.length <= 0)
        return;
    var aniId = mpwebgl.instance.loadanimation('items/anim/' + animDirs[animIndex]);
    if(aniId > 0){
        if (++animIndex == animDirs.length)
            animIndex = 0;
    }
    else
         console.log("load animation fail");
}
// コンタクトレンズは実写アバターでのみ利用可能。
function onLensChange() {
    if (!currentFaceIsPhoto)
        return;
    if (lensDirs == undefined || lensDirs == null || lensDirs.length <= 0)
        return;
    var lenId = mpwebgl.instance.loadcontactlen('items/lens/' + lensDirs[lensIndex]);
    console.log(lensDirs[lensIndex])
    if (lenId > 0) {
        if (++lensIndex == lensDirs.length)
        lensIndex = 0;
    }
    else
        console.error("load len fail");
}
function onLensClear() {
    if (!currentFaceIsPhoto)
        return;
    mpwebgl.instance.unloadcontactlen();
}

function onHairClear() {
    if(currentFaceHairDisabled)
        return;
    mpwebgl.instance.unloadhair();
}

function onBeardClear() {
    mpwebgl.instance.unloadbear();
}

// 眼鏡ボタン（Clear）。実写アバターでは眼鏡(Glasses)を、
// 実写でないアバターではアクセサリー(Accessory)を取り外す。
function onGlassesClear() {
    if(currentFaceIsPhoto){
        mpwebgl.instance.unloadglasses();
    } else {
        mpwebgl.instance.unloadaccessory();
    }
}

function onCosmeClear() {
    if(!currentFaceIsPhoto)
        return;
    mpwebgl.instance.unloadcosme();
}

function handleFileSelectAvtr(evt) {
    var files = evt.target.files;
    genMode = "avatar";
    mpwebgl.instance.requestAvatar(files[0], genMode);
    onloading();
}
function onloading(argument) {
    $(loadingbar).show();
    $(inputbar).hide();
}
function offloading(argument) {
    $("#filesavtr")[0].value = "";
      $(loadingbar).hide();
    $(inputbar).show();
}

jQuery(document).ready(function() {
    mpwebgl = $('#mpcanvas').mpwebgl({
        size: [],
        showfps: true,
        lookat: true
    });
    initLookAt();
    if(!inputbar)
        inputbar = $('#lblfilesavtr');
    if(!loadingbar)
        loadingbar = $("#loadingbar");
    
    $('#filesavtr').on("change", handleFileSelectAvtr);
    $(document).on("mpLoadComplete", function() {
        $("#mpcanvas").show();
        initEvt();
        if(faceFiles == undefined || faceFiles == null || faceFiles.length <= 0)
            return;
        var faceId = mpwebgl.instance.loadnextface("items/face/" + faceFiles[0]);
        if(faceId < 0)
            console.error("Load face error");
        else {
            currentFaceIsPhoto = isPhotoBasedFace(faceFiles[0]);
            updatePhotoOnlyButtons();
            currentFaceHairDisabled = isHairDisabledFace(faceFiles[0]);
            updateHairButtons();
        }
    });
    $(document).on("mpLoadYourAvatarComplete", function() {
        // 写真から生成したアバターは実写に基づく。
        currentFaceIsPhoto = true;
        updatePhotoOnlyButtons();
        // 写真から生成したアバターは Hair 無効化対象ではない。
        currentFaceHairDisabled = false;
        updateHairButtons();
        offloading();
        disableAnimButton();
    });
    $(document).on("mpGlobalError", function(e, data) {
        offloading();
        showError(data);
    });
    $(document).on("mpTimeoutRequestError", function(e, data) {
        offloading();
        showError(data);
    });
    if(!footer)
        footer = $("#mpfooter");
    var timeout, hidetime = 1000;
    footer.hover(function () {
        clearTimeout(timeout);
        setTimeout(showFooter, 0);
    }, function () {
        timeout = setTimeout(function(){
            hideFooter();
        },hidetime);
    });
    timeout = setTimeout(hideFooter, hidetime);
});
function hideFooter(argument) {
    footer.animate({
        opacity: 0.25,
        bottom : "-50"
    }, 1000, function() {
    });
}
function showFooter() {
    footer.animate({
        opacity: 1.0,
        bottom : "0"
    }, 100, function() {
    });
}
function disableAnimButton() {
    $("#animationStart").css( "opacity", 0.2);
    $("#animationStart").attr('disabled', true);
}
function enableAnimButton() {
    $("#animationStart").css( "opacity", 1.0);
    $("#animationStart").attr('disabled', false);
}

// コンタクトレンズ／コスメは実写アバターでのみ利用可能。
// 実写でないアバターでは、ANIMATIONボタンの不活性化と同じ見た目
// （opacity 0.2 + disabled属性）でボタンをグレーアウトする。
function updatePhotoOnlyButtons() {
    var ids = "#lensChange, #lensClear, #cosmeLip, #cosmeCheek, #cosmeEye, #cosmeClear";
    $(ids).css("opacity", currentFaceIsPhoto ? 1.0 : 0.2);
    $(ids).attr("disabled", !currentFaceIsPhoto);
}

// Hair（Change / Clear）ボタンの利用可否を更新する。
// hairDisabledFaceFiles に含まれる顔では、ANIMATIONボタンの不活性化と
// 同じ見た目（opacity 0.2 + disabled属性）でグレーアウトする。
function updateHairButtons() {
    var ids = "#hairChange, #hairClear";
    $(ids).css("opacity", currentFaceHairDisabled ? 0.2 : 1.0);
    $(ids).attr("disabled", currentFaceHairDisabled);
}

// コスメ（Lip / Cheek / Eye / Clear）は実写アバターでのみ利用可能。
function onCosmeLipChange() {
    if(!currentFaceIsPhoto)
        return;
    if(cosmeLips == undefined || cosmeLips == null || cosmeLips.length <= 0)
        return;
    var cosmeId = mpwebgl.instance.loadcosme('items/cosme/lip/' + cosmeLips[cosmeLipIndex] + '/cosme.csm', 0);
    if(cosmeId > 0){
        if (++cosmeLipIndex == cosmeLips.length)
            cosmeLipIndex = 0;
    }
    else
        console.error("load comse lip fail");
}
function onCosmeCheekChange() {
    if(!currentFaceIsPhoto)
        return;
    if(cosmeCheeks == undefined || cosmeCheeks == null || cosmeCheeks.length <= 0)
        return;
    var cosmeId = mpwebgl.instance.loadcosme('items/cosme/cheek/' + cosmeCheeks[cosmeCheekIndex] + '/cosme.csm', 1);
    if(cosmeId > 0){
        if (++cosmeCheekIndex == cosmeCheeks.length)
            cosmeCheekIndex = 0;
    }
    else
        console.error("load comse cheek fail");
}
function onCosmeEyeChange() {
    if(!currentFaceIsPhoto)
        return;
    if(cosmeEyes == undefined || cosmeEyes == null || cosmeEyes.length <= 0)
        return;
    var cosmeId = mpwebgl.instance.loadcosme('items/cosme/eye/' + cosmeEyes[cosmeEyeIndex] + '/cosme.csm', 2);
    if(cosmeId > 0){
        if (++cosmeEyeIndex == cosmeEyes.length)
            cosmeEyeIndex = 0;
    }
    else
        console.error("load comse eye fail");
}
function onCosmeClear() {
    if(!currentFaceIsPhoto)
        return;
    mpwebgl.instance.unloadcosme(3); // LIP:0, EYE:1, CHEEK:2, ALL: 3
}
function showError(jsonStrErr){
    var errText = jsonStrErr.responseJSON.error.message;
    alert(errText);
}
function initLookAt(){
    if(!Module['canvas'])
        return;
    var c = Module['canvas'];
    // Track the mouse over the whole document so the avatar keeps following
    // the cursor even when it leaves the canvas drawing area.
    $(document).on('mousemove', function(e) {
        if(!mpwebgl)
            return;
        // While the cursor is over the bottom UI area (#mpfooter), reset the
        // gaze to neutral so tracking doesn't interfere with operating the controls.
        if($(e.target).closest('#mpfooter').length){
            mpwebgl.instance.resetlookat();
            return;
        }
        // Normalize against the canvas display size (getBoundingClientRect),
        // not the drawing-buffer size. CSS may scale the canvas down
        // (e.g. #mpcanvas max-width/height: 600px vs. a buffer up to 700px),
        // so dividing display-pixel coords by the buffer size skews the gaze.
        var bounds = c.getBoundingClientRect();
        var x = (e.clientX - bounds.left) / bounds.width;
        var y = 1.0 - (e.clientY - bounds.top) / bounds.height;
        mpwebgl.instance.lookat(x, y);
    });
    // Only reset the gaze when the cursor leaves the browser window entirely.
    $(document).on('mouseleave', function(e) {
        if(!mpwebgl)
            return;
        mpwebgl.instance.resetlookat();
    });
}
