<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Bien;

class DatabaseSeeder extends Seeder {
    public function run(): void {
        // Admin
        User::create([
            'nom' => 'Admin', 'prenom' => 'Systeme',
            'email' => 'admin@habitat.sn', 'telephone' => '+221 77 000 00 00',
            'password' => Hash::make('password'), 'role' => 'admin', 'actif' => true,
        ]);

        // Agents
        $agents = [
            ['nom'=>'Diallo',  'prenom'=>'Amadou',   'email'=>'amadou@agent.sn',   'tel'=>'+221 77 111 11 11'],
            ['nom'=>'Ndiaye',  'prenom'=>'Fatou',    'email'=>'fatou@agent.sn',    'tel'=>'+221 77 222 22 22'],
            ['nom'=>'Sow',     'prenom'=>'Ibrahima', 'email'=>'ibrahima@agent.sn', 'tel'=>'+221 77 333 33 33'],
            ['nom'=>'Cisse',   'prenom'=>'Aida',     'email'=>'aida@agent.sn',     'tel'=>'+221 77 444 44 44'],
        ];
        $agentUsers = [];
        foreach ($agents as $a) {
            $agentUsers[] = User::create([
                'nom'=>$a['nom'], 'prenom'=>$a['prenom'], 'email'=>$a['email'],
                'telephone'=>$a['tel'], 'password'=>Hash::make('password'),
                'role'=>'agent', 'actif'=>true,
            ]);
        }

        // Clients
        $clients = [
            ['nom'=>'Diop',  'prenom'=>'Ousmane',  'email'=>'ousmane@gmail.com', 'tel'=>'+221 76 111 11 11'],
            ['nom'=>'Fall',  'prenom'=>'Aissatou', 'email'=>'aissatou@gmail.com','tel'=>'+221 76 222 22 22'],
            ['nom'=>'Niang', 'prenom'=>'Ibou',     'email'=>'ibou@gmail.com',    'tel'=>'+221 76 333 33 33'],
        ];
        foreach ($clients as $c) {
            User::create([
                'nom'=>$c['nom'], 'prenom'=>$c['prenom'], 'email'=>$c['email'],
                'telephone'=>$c['tel'], 'password'=>Hash::make('password'),
                'role'=>'client', 'actif'=>true,
            ]);
        }

        // Biens
        $biens = [
            ['titre'=>'Villa moderne aux Almadies',    'prix'=>450000000, 'ville'=>'Dakar',       'quartier'=>'Almadies',     'surface'=>350, 'chambres'=>5, 'sdb'=>3, 'type'=>'Villa',       'trans'=>'Vente',    'lat'=>14.7407, 'lon'=>-17.5108, 'statut'=>'valide'],
            ['titre'=>'Appartement F3 au Plateau',     'prix'=>350000,    'ville'=>'Dakar',       'quartier'=>'Plateau',      'surface'=>90,  'chambres'=>3, 'sdb'=>2, 'type'=>'Appartement', 'trans'=>'Location', 'lat'=>14.6937, 'lon'=>-17.4441, 'statut'=>'valide'],
            ['titre'=>'Maison R+1 a Thies',            'prix'=>85000000,  'ville'=>'Thies',       'quartier'=>'Centre-ville', 'surface'=>180, 'chambres'=>4, 'sdb'=>2, 'type'=>'Maison',      'trans'=>'Vente',    'lat'=>14.7889, 'lon'=>-16.9255, 'statut'=>'valide'],
            ['titre'=>'Terrain viabilise a Saly',      'prix'=>25000000,  'ville'=>'Mbour',       'quartier'=>'Saly',         'surface'=>500, 'chambres'=>null,'sdb'=>null,'type'=>'Terrain', 'trans'=>'Vente',    'lat'=>14.4668, 'lon'=>-17.0004, 'statut'=>'valide'],
            ['titre'=>'Bureau moderne aux Almadies',   'prix'=>800000,    'ville'=>'Dakar',       'quartier'=>'Almadies',     'surface'=>120, 'chambres'=>null,'sdb'=>null,'type'=>'Bureau',  'trans'=>'Location', 'lat'=>14.7407, 'lon'=>-17.5108, 'statut'=>'valide'],
            ['titre'=>'Villa avec piscine a Saly',     'prix'=>350000000, 'ville'=>'Mbour',       'quartier'=>'Saly',         'surface'=>450, 'chambres'=>6, 'sdb'=>4, 'type'=>'Villa',       'trans'=>'Vente',    'lat'=>14.4668, 'lon'=>-17.0004, 'statut'=>'valide'],
            ['titre'=>'Appartement F2 a Mermoz',       'prix'=>250000,    'ville'=>'Dakar',       'quartier'=>'Mermoz',       'surface'=>65,  'chambres'=>2, 'sdb'=>1, 'type'=>'Appartement', 'trans'=>'Location', 'lat'=>14.7167, 'lon'=>-17.4677, 'statut'=>'valide'],
            ['titre'=>'Maison a Saint-Louis',          'prix'=>45000000,  'ville'=>'Saint-Louis', 'quartier'=>'Nord Foire',   'surface'=>150, 'chambres'=>4, 'sdb'=>2, 'type'=>'Maison',      'trans'=>'Vente',    'lat'=>16.0179, 'lon'=>-16.4897, 'statut'=>'valide'],
            ['titre'=>'Terrain a Ziguinchor',          'prix'=>15000000,  'ville'=>'Ziguinchor',  'quartier'=>'Centre',       'surface'=>300, 'chambres'=>null,'sdb'=>null,'type'=>'Terrain', 'trans'=>'Vente',    'lat'=>12.5576, 'lon'=>-16.2728, 'statut'=>'en_attente'],
            ['titre'=>'Villa a Kaolack',               'prix'=>120000000, 'ville'=>'Kaolack',     'quartier'=>'Medina',       'surface'=>280, 'chambres'=>5, 'sdb'=>3, 'type'=>'Villa',       'trans'=>'Vente',    'lat'=>14.1517, 'lon'=>-16.0726, 'statut'=>'valide'],
        ];

        foreach ($biens as $i => $b) {
            Bien::create([
                'user_id'    => $agentUsers[$i % count($agentUsers)]->id,
                'titre'      => $b['titre'],
                'description'=> 'Belle propriete bien situee avec toutes les commodites. Ideal pour habitation ou investissement.',
                'prix'       => $b['prix'],
                'ville'      => $b['ville'],
                'quartier'   => $b['quartier'],
                'surface'    => $b['surface'],
                'chambres'   => $b['chambres'],
                'salles_bain'=> $b['sdb'],
                'type_bien'  => $b['type'],
                'transaction'=> $b['trans'],
                'latitude'   => $b['lat'],
                'longitude'  => $b['lon'],
                'statut'     => $b['statut'],
            ]);
        }

        $this->command->info('Base de donnees peuplee avec succes !');
        $this->command->info('Admin   : admin@habitat.sn / password');
        $this->command->info('Agent   : amadou@agent.sn / password');
        $this->command->info('Client  : ousmane@gmail.com / password');
    }
}
