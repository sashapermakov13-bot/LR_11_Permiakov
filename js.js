$(function () {

    let words = [{ en: "apple", ua: "яблуко" }, { en: "car", ua: "авто" },{ en: "sun", ua: "сонце" },{ en: "dog", ua: "собака" },{ en: "milk", ua: "молоко" },{ en: "tree", ua: "дерево" },{ en: "phone", ua: "телефон" }, { en: "house", ua: "дім" }, { en: "water", ua: "вода" }, { en: "flower", ua: "квітка" }];

    words.sort(() => Math.random() - 0.5);

    let index = 0;
    let correct = 0;
    let wrong = 0;

    $("#word").text(words[index].en);
    $("#total").text(words.length);
    $("#step").text(index + 1);

    $("#check").click(function () {

        let user = $("#answer").val().trim().toLowerCase();
        let right = words[index].ua.toLowerCase();

        if (user === right) {
            correct++;
            $("#correct").text(correct);
        } else {
            wrong++;
            $("#wrong").text(wrong);
        }

        index++;

        $("#answer").val("");
        if (index < words.length) {
            $("#word").text(words[index].en);
            $("#step").text(index + 1);
        }
        else {
            $("#modal").show();

            let level = "Початківець";
            if (correct === 10) level = "Профі";
            else if (correct >= 7) level = "Добре";
            else if (correct >= 4) level = "Середній";

            $("#result-text").html(`
                Правильних: <b>${correct}</b><br>
                Неправильних: <b>${wrong}</b><br><br>
                Ваш рівень: <b>${level}</b>
            `);
        }
    });

    $("#restart").click(function () {
        location.reload();
    });
});