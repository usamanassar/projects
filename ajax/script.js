// === 1. Read a local file ==========================================
function fetchLocalFile() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'sample.txt', true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                document.getElementById('result').innerText = xhr.responseText;
            } else {
                document.getElementById('result').innerText = 'Could not load file.';
            }
        }
    };
    xhr.send();
}

// === 2. Fetch Namaz times (Islamabad) ===============================
function fetchNamazTimes() {
    var xhr = new XMLHttpRequest();
    var url = 'https://api.aladhan.com/v1/timingsByCity?city=Islamabad&country=Pakistan&method=2';
    xhr.open('GET', url, true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var response = JSON.parse(xhr.responseText);
            if (response.code === 200 && response.data && response.data.timings) {
                var t = response.data.timings;
                var html = '<strong>Namaz Times for Islamabad</strong><ul>' +
                    '<li>Fajr: ' + t.Fajr + '</li>' +
                    '<li>Dhuhr: ' + t.Dhuhr + '</li>' +
                    '<li>Asr: ' + t.Asr + '</li>' +
                    '<li>Maghrib: ' + t.Maghrib + '</li>' +
                    '<li>Isha: ' + t.Isha + '</li>' +
                    '<li>Sunrise: ' + t.Sunrise + '</li>' +
                    '<li>Sunset: ' + t.Sunset + '</li>' +
                    '</ul>';
                document.getElementById('result').innerHTML = html;
            } else {
                document.getElementById('result').innerHTML = 'Could not fetch Namaz times.';
            }
        }
    };
    xhr.send();
}

// === 3. Fetch list of posts =========================================
function fetchPosts() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts?_limit=5', true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var posts = JSON.parse(xhr.responseText);
            var html = '<strong>Posts List:</strong><ul>';
            posts.forEach(function(post) {
                html += '<li><strong>' + post.title + '</strong><br>' + post.body + '</li>';
            });
            html += '</ul>';
            document.getElementById('result').innerHTML = html;
        }
    };
    xhr.send();
}

// === 4. Fetch a single random post ==================================
function fetchPost() {
    var xhr = new XMLHttpRequest();
    var postId = Math.floor(Math.random() * 100) + 1;
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/' + postId, true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var post = JSON.parse(xhr.responseText);
            var html = '<strong>Post Title:</strong> ' + post.title + '<br>' +
                       '<strong>Body:</strong> <br>' + post.body;
            document.getElementById('result').innerHTML = html;
        }
    };
    xhr.send();
}

// === 5. Fetch a random user =========================================
function fetchUser() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://randomuser.me/api/', true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var data = JSON.parse(xhr.responseText);
            var user = data.results[0];
            var html = '<strong>Name:</strong> ' + user.name.first + ' ' + user.name.last + '<br>' +
                       '<strong>Email:</strong> ' + user.email + '<br>' +
                       '<img src="' + user.picture.medium + '" alt="User Picture">';
            document.getElementById('result').innerHTML = html;
        }
    };
    xhr.send();
}

// === 6. Fetch a random car image ====================================
// Using Unsplash Source API which provides random car photos
// === 6. Fetch a random car-like image using Picsum ===================
function fetchCarImage() {
    // Picsum gives a random photo every time without caching issues
    const carUrl = 'https://picsum.photos/600/400?random=' + Date.now();
    const html = '<strong>Random Car Image (example photo):</strong><br>' +
                 '<img src="' + carUrl + '" alt="Random Car" class="car-image">';
    document.getElementById('result').innerHTML = html;
}

